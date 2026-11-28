import { db } from "@/db";
import { chatMessages, leads } from "@/db/schema";
import {
  callOpenAI,
  buildWhatsAppUrl,
  finalScore,
  runFlow,
  type ChatTurn,
  type LeadDraft,
  type Stage,
} from "@/lib/assistant";
import type { ServiceKey } from "@/lib/site";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Body = {
  sessionId?: string;
  stage?: Stage;
  lead?: LeadDraft;
  message?: string;
  history?: ChatTurn[];
  source?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }

  const sessionId = (body.sessionId ?? "").slice(0, 80) || `web-${Date.now()}`;
  const message = (body.message ?? "").slice(0, 2000);
  const stage = (body.stage ?? "greeting") as Stage;
  const incomingLead: LeadDraft = {
    name: body.lead?.name,
    contact: body.lead?.contact,
    service: body.lead?.service as ServiceKey | undefined,
    needs: body.lead?.needs,
  };

  const flow = runFlow({ stage, message, history: body.history ?? [], lead: incomingLead });

  // Capa IA opcional: si hay OPENAI_API_KEY, redactamos con el modelo manteniendo
  // el mismo flujo de ventas y los mismos datos capturados.
  let engine = "flow";
  let reply = flow.reply;
  let lead = flow.lead;
  let readyForWhatsApp = flow.readyForWhatsApp;
  let nextStage = flow.nextStage;

  const ai = await callOpenAI({ history: body.history ?? [], stage, lead });
  if (ai && ai.reply) {
    engine = ai.engine;
    reply = ai.reply;
    lead = { ...lead, ...ai.lead };
    readyForWhatsApp = ai.readyForWhatsApp ?? readyForWhatsApp;
  }

  if (!lead.service) {
    lead.service = flow.lead.service;
  }
  nextStage = readyForWhatsApp ? "handoff" : nextStage;

  // Persistencia (auditoría + re-entrenamiento). Si la BD no está lista, la
  // conversación sigue funcionando igual.
  try {
    if (message) {
      await db.insert(chatMessages).values({ sessionId, role: "user", content: message, engine });
    }
    await db.insert(chatMessages).values({ sessionId, role: "assistant", content: reply, engine });
  } catch {
    /* la BD puede no estar migrada todavía */
  }

  let leadId: number | null = null;
  const qualified = Boolean(lead.name && lead.contact);
  if (readyForWhatsApp || qualified) {
    try {
      const existing = await db
        .select({ id: leads.id })
        .from(leads)
        .where(eq(leads.contact, lead.contact ?? ""))
        .orderBy(desc(leads.id))
        .limit(1);

      const values = {
        name: lead.name ?? "Sin nombre",
        contact: lead.contact ?? "Sin dato",
        service: lead.service ?? "general",
        needs: lead.needs ?? "",
        source: body.source ?? "assistant",
        channel: "whatsapp",
        stage: readyForWhatsApp ? "handoff_whatsapp" : nextStage,
        score: finalScore(lead),
      };

      if (existing.length > 0) {
        await db.update(leads).set(values).where(eq(leads.id, existing[0].id));
        leadId = existing[0].id;
      } else {
        const inserted = await db.insert(leads).values(values).returning({ id: leads.id });
        leadId = inserted[0]?.id ?? null;
      }
    } catch {
      /* el lead sigue devolviéndose aunque la BD falle */
    }
  }

  const whatsappUrl =
    readyForWhatsApp || qualified ? flow.whatsappUrl ?? buildWhatsAppUrl(lead) : undefined;

  return Response.json({
    reply,
    stage: nextStage,
    lead,
    engine,
    readyForWhatsApp,
    whatsappUrl,
    leadId,
  });
}
