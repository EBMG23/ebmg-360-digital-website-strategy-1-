import { db } from "@/db";
import { leads } from "@/db/schema";
import type { ServiceKey } from "@/lib/site";
import { desc, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const VALID_SERVICES: ServiceKey[] = ["web", "ia", "diseno", "academico", "general"];

function clean(value: unknown, max: number, fallback = "") {
  const str = typeof value === "string" ? value.trim() : "";
  return (str || fallback).slice(0, max);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  const name = clean(body.name, 160, "Sin nombre");
  const contact = clean(body.contact, 220, "Sin dato");
  const serviceInput = clean(body.service, 80, "general");
  const service = (VALID_SERVICES.includes(serviceInput as ServiceKey) ? serviceInput : "general") as string;
  const needs = clean(body.needs, 2000);

  if (contact === "Sin dato") {
    return Response.json({ ok: false, error: "Necesitamos un correo o teléfono." }, { status: 400 });
  }

  try {
    const inserted = await db
      .insert(leads)
      .values({
        name,
        contact,
        service,
        needs,
        source: clean(body.source, 40, "web"),
        channel: clean(body.channel, 40, "form"),
        stage: "nuevo",
        score: service !== "general" ? 40 : 20,
      })
      .returning({ id: leads.id });

    return Response.json({ ok: true, id: inserted[0]?.id ?? null });
  } catch {
    return Response.json({ ok: false, error: "No se pudo guardar la solicitud." }, { status: 500 });
  }
}

function authorized(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? request.headers.get("x-admin-code") ?? "";
  const expected = process.env.ADMIN_PASSCODE ?? "EBMG360";
  return code === expected;
}

export async function GET(request: Request) {
  if (!authorized(request)) {
    return Response.json({ ok: false, error: "Código de acceso inválido." }, { status: 401 });
  }

  try {
    const rows = await db.select().from(leads).orderBy(desc(leads.id)).limit(100);
    const totals = await db
      .select({
        total: sql<number>`count(*)::int`,
        whatsapp: sql<number>`count(*) filter (where ${leads.channel} = 'whatsapp')::int`,
        avgScore: sql<number>`coalesce(round(avg(${leads.score}))::int, 0)`,
      })
      .from(leads);

    return Response.json({ ok: true, leads: rows, totals: totals[0] ?? null });
  } catch {
    return Response.json({ ok: false, error: "Base de datos no disponible." }, { status: 500 });
  }
}
