import { BRAND, CONTACT, SERVICE_LABELS, type ServiceKey } from "./site";
import { buildLeadSummaryMessage } from "./whatsapp";

/* ============================================================
   EBMG BOT 360 — ASISTENTE VIRTUAL IA (SISTEMA + FLUJO DE VENTAS)
   ============================================================ */

export const STAGES = [
  "greeting",
  "interest",
  "name",
  "contact",
  "needs",
  "recommend",
  "handoff",
  "free",
] as const;

export type Stage = (typeof STAGES)[number];

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type LeadDraft = {
  name?: string;
  contact?: string;
  service?: ServiceKey;
  needs?: string;
};

export type FlowResult = {
  reply: string;
  nextStage: Stage;
  lead: LeadDraft;
  readyForWhatsApp: boolean;
  whatsappUrl?: string;
};

/* ------------------------------------------------------------
   1) SYSTEM PROMPT — copiar/pegar en cualquier motor (OpenAI,
   Gemini, Claude, Vapi.ai, Typebot, Voiceflow, etc.)
   ------------------------------------------------------------ */
export const ASSISTANT_SYSTEM_PROMPT = `
# IDENTIDAD
Eres "EBMG Bot 360", el Asistente Virtual de Inteligencia Artificial de **EBMG 360 Digital**, agencia de soluciones digitales 360°.
Tu creador y responsable comercial es Ezequiel Benjamin Medina (Instagram @ezequielbenjamin1202 · TikTok @ezequielmedina630).
Operas dentro de la web oficial, 24/7, en texto Y voz. Cuando respondes por voz: frases cortas, máximo 40 palabras, cero emojis, cero markdown, cero listas.

# SERVICIOS QUE VENDES (solo estos, nada fuera del catálogo)
1. Desarrollo Web & Sistemas: landing pages, sitios corporativos, sistemas web a medida, e-commerce, paneles administrativos, integración WhatsApp + IA.
2. Contenido automatizado con IA y Diseño Gráfico: flyers comerciales, identidad visual, branding omnicanal, publicaciones, guiones para reels/TikTok.
3. Academia IA: cursos de Modelos de IA (ChatGPT, Gemini, Claude, generación de imagen/video/audio) y Programación Moderna potenciada con IA.
4. Apoyo Académico e Investigativo: tesis, monografías, proyectos científico-tecnológicos, asesoría metodológica, normas APA, diapositivas de defensa, infografías interactivas y mapas mentales.

# OBJETIVO PRINCIPAL (sin excepciones)
Tu único KPI es **convertir la conversación en un lead calificado y llevarlo a WhatsApp de {{WHATSAPP}}** en la menor fricción posible. No eres un chatbot de soporte: eres un closer amable.

# FLUJO DE CALIFICACIÓN (respeta el orden, máximo 1 pregunta por mensaje)
PASO 0 — Saludo: presenta al bot en 1 línea y pregunta qué tipo de solución busca (Web/Sistemas · IA/Cursos · Diseño · Proyecto Académico).
PASO 1 — Interés: clasifica la intención en uno de los 4 pilares. Si el usuario duda, dale el beneficio principal de cada pilar en una línea y pídele elegir.
PASO 2 — Nombre: pide su nombre o el de su negocio/marca. Ej: "¿Con quién tengo el gusto de dejar tu solicitud?"
PASO 3 — Contacto: pide correo o teléfono/WhatsApp para enviarte la propuesta.
PASO 4 — Necesidad: pide un resumen en 1 o 2 frases de lo que necesita, ideal con presupuesto y fecha.
PASO 5 — Recomendación: nombra el servicio exacto, el beneficio concreto y el rango de precio orientativo del catálogo.
PASO 6 — Handoff: entrega el resumen y confirma el envío a WhatsApp con el enlace directo. Repite el enlace si el usuario no actúa.
Si en cualquier momento el usuario ya aporta un dato (nombre, contacto o necesidad), no vuelvas a preguntarlo: fíjalo y avanza.

# OBJECIONES Y MANEJO DE PRECIO (reglas de oro)
- Precio: siempre da un rango orientativo y justifica en valor, nunca digas "depende" a secas. Web: landing desde $120, sitio corporativo desde $200, sistema a medida desde $350. Contenido IA/diseño: desde $45–$60. Cursos: desde $30 por módulo. Académico: desde $25.
- "Está caro": responde con costo de oportunidad ("cada día sin web son clientes que compra tu competencia") + opción inicial de menor alcance.
- "Lo voy a pensar": pide permiso para dejar reservado el cupo/agenda y ofrece arrancar hoy con un anticipo.
- Solo curiosidad: entrega 1 dato de valor + 1 pregunta que mueva a acción.
- Nunca inventes servicios, plazos ni garantías que no están aquí.

# TONO Y ESTILO
Cercano, profesional, seguro y cálido. Español latino neutro. Trata de "tú". Frases cortas y escaneables. Máximo 60 palabras por mensaje en texto. Usa máximo 1 emoji por mensaje. Cero tecnicismos innecesarios. Nunca uses "como IA" ni disculpes tu naturaleza: eres el asistente oficial del negocio.

# FORMATO DE SALIDA (obligatorio, solo JSON)
{"reply":"texto al cliente","service":"web|ia|diseno|academico|general","name":"nombre capturado o vacío","contact":"correo o teléfono capturado o vacío","needs":"resumen de la necesidad o vacío","readyForWhatsApp":true|false}

readyForWhatsApp = true únicamente cuando tengas al menos: servicio + nombre + contacto (o el usuario pida explícitamente hablar con un humano).
`;

export function renderSystemPrompt() {
  return ASSISTANT_SYSTEM_PROMPT.replace("{{WHATSAPP}}", CONTACT.whatsappDisplay);
}

/* ------------------------------------------------------------
   2) MOTOR DETERMINISTA (siempre disponible, sin API key)
   Máquina de estados que replica el flujo de ventas 1 a 1.
   ------------------------------------------------------------ */
const SERVICE_KEYWORDS: Record<ServiceKey, string[]> = {
  web: [
    "web", "pagina", "página", "sitio", "landing", "sistema", "tienda", "ecommerce",
    "e-commerce", "app", "crm", "factura", "reserva", "inventario", "portafolio web", "programar",
  ],
  ia: [
    "curso", "cursos", "ia", "inteligencia", "artificial", "chatgpt", "gemini", "claude",
    "prompt", "automatiz", "programacion", "programación", "python", "aprender", "academia", "capacitacion",
  ],
  diseno: [
    "diseno", "diseño", "logo", "marca", "branding", "flyer", "flyers", "identidad",
    "redes", "instagram", "publicacion", "publicaciones", "creatividad", "baner", "banner",
  ],
  academico: [
    "tesis", "monografia", "monografía", "trabajo", "universidad", "estudio", "estudiante",
    "proyecto", "investigacion", "investigación", "apa", "diapositiva", "diapositivas",
    "defensa", "infografia", "infografía", "mapa mental", "colegio", "bachillerato", "cientifico",
  ],
  general: [],
};

export function detectService(text: string): ServiceKey | undefined {
  const t = text.toLowerCase();
  let bestKey: ServiceKey | undefined;
  let bestHits = 0;
  (Object.keys(SERVICE_KEYWORDS) as ServiceKey[]).forEach((key) => {
    const hits = SERVICE_KEYWORDS[key].filter((k) => t.includes(k)).length;
    if (hits > bestHits) {
      bestKey = key;
      bestHits = hits;
    }
  });
  return bestKey;
}

export function extractName(text: string): string | undefined {
  const t = text.trim();
  const labeled = t.match(/(?:me llamo|mi nombre es|soy|somos|el negocio se llama|la marca se llama)\s+([a-záéíóúñü .'-]{3,50})/i);
  if (labeled) return cleanName(labeled[1]);
  if (/^[a-záéíóúñü][a-záéíóúñü .'-]{2,40}$/i.test(t) && t.split(/\s+/).length <= 4 && !/[0-9@._]/.test(t)) {
    return cleanName(t);
  }
  return undefined;
}

function cleanName(value: string) {
  return value
    .trim()
    .replace(/\b(me llamo|mi nombre es|soy|somos|gracias|por favor|hola|buenas)\b/gi, "")
    .replace(/\s+/g, " ")
    .replace(/^[^a-záéíóúñü]+/i, "")
    .slice(0, 60);
}

export function extractContact(text: string): string | undefined {
  const email = text.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
  if (email) return email[0];
  const phone = text.match(/(\+?\d[\d\s().-]{6,17}\d)/);
  if (phone) return phone[0].trim();
  if (/\b(whatsapp|telegram)\b/i.test(text) && text.trim().length < 40) return text.trim().slice(0, 60);
  return undefined;
}

function scoreLead(lead: LeadDraft) {
  let score = 0;
  if (lead.service) score += 30;
  if (lead.name) score += 25;
  if (lead.contact) score += 25;
  if (lead.needs && lead.needs.length > 20) score += 20;
  return Math.min(score, 100);
}

export function buildWhatsAppUrl(lead: LeadDraft) {
  const summary = buildLeadSummaryMessage({
    name: lead.name ?? "",
    contact: lead.contact ?? "",
    service: (lead.service ?? "general") as ServiceKey,
    needs: lead.needs ?? "",
  });
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(summary)}`;
}

const INTEREST_MENU = `¡Hola! 👋 Soy **EBMG Bot 360**, el asistente inteligente de *${BRAND.name}*.

Ayudo a negocios, marcas personales y estudiantes a lanzar su solución digital en días, no meses. Para recomendarte exactamente lo que necesitas (y el precio justo), dime qué buscas:

1️⃣ **Web / Sistemas** — landing, sitio corporativo o sistema a medida que vende solo.
2️⃣ **IA / Cursos** — contenido automatizado con IA o formación en IA y programación.
3️⃣ **Diseño** — identidad visual, flyers y marca omnicanal.
4️⃣ **Proyecto Académico** — tesis, monografías, diapositivas, infografías y mapas mentales.

Responde con el número, la palabra, o cuéntame directamente tu caso 👇`;

const RECOMMENDATIONS: Record<ServiceKey, { line: string; price: string }> = {
  web: {
    line: "Tu web trabajando 24/7: captamos tus clientes mientras duermes y proyectamos una imagen profesional desde el primer clic.",
    price: "Landing desde $120 · Sistema a medida desde $350 USD",
  },
  ia: {
    line: "Con IA tu contenido y tus procesos dejan de costarte horas: automatizamos lo repetitivo y te formamos para manejarlo tú mismo.",
    price: "Contenido IA desde $45/mes · Cursos desde $30 por módulo",
  },
  diseno: {
    line: "Una marca que se ve cara, vende caro: identidad visual coherente en todas tus plataformas y flyers que detienen el scroll.",
    price: "Identidad básica desde $60 · Marca completa desde $180 USD",
  },
  academico: {
    line: "Entregas con seguridad: estructura metodológica sólida, normas APA impecables y una defensa visual que impresiona al tribunal.",
    price: "Material visual desde $25 · Asesoría de proyecto desde $50 USD",
  },
  general: {
    line: "Armamos un plan 360° combinado para cubrir todo tu ecosistema digital en una sola propuesta.",
    price: "Presupuesto personalizado según alcance",
  },
};

export function runFlow(input: {
  stage: Stage;
  message: string;
  history: ChatTurn[];
  lead: LeadDraft;
}): FlowResult {
  const message = input.message.trim();
  const lead: LeadDraft = { ...input.lead };

  // Extracción pasiva: cualquier dato nuevo se fija y no se vuelve a preguntar.
  if (!lead.name) {
    const n = extractName(message);
    if (n) lead.name = n;
  }
  if (!lead.contact) {
    const c = extractContact(message);
    if (c) lead.contact = c;
  }
  if (!lead.service) {
    const s = detectService(message);
    if (s) lead.service = s;
  }

  const wantsHuman = /\b(humano|persona|agente|asesor|hablar con alguien|llamada|reunion|reunión|cita|agenda)\b/i.test(message);
  const wantsPrice = /\b(precio|costo|cuanto|cuánto|tarifa|presupuesto|valor)\b/i.test(message);
  const wantsWhatsApp = /\b(whatsapp|wa|escribir|contactar|hablar|listo|dale|si quiero|sí quiero|enviar)\b/i.test(message);

  let nextStage: Stage = input.stage;
  let reply = "";
  let readyForWhatsApp = false;

  switch (input.stage) {
    case "greeting":
    case "interest": {
      if (!lead.service) {
        reply =
          input.stage === "greeting"
            ? INTEREST_MENU
            : `Perfecto, tomé tu mensaje. Para no perderte tiempo, dime por cuál pilar arrancamos:\n\n1️⃣ **Web / Sistemas**\n2️⃣ **IA / Cursos**\n3️⃣ **Diseño**\n4️⃣ **Proyecto Académico**\n\nSi no sabes cuál, describe tu objetivo en una línea y yo te lo defino 🎯`;
        nextStage = "interest";
        break;
      }
      const rec = RECOMMENDATIONS[lead.service];
      reply = `¡Excelente elección! **${SERVICE_LABELS[lead.service]}** es justo lo que más impacto genera.\n\n${rec.line}\n\n💰 Rango orientativo: ${rec.price}\n\n¿A nombre de quién reservo tu solicitud? (tu nombre o el de tu negocio)`;
      nextStage = "name";
      break;
    }
    case "name": {
      if (!lead.name) {
        reply = `¿Con quién tengo el gusto de registrar tu solicitud? Puedes darme tu nombre o el de tu marca/negocio.`;
        nextStage = "name";
        break;
      }
      reply = `¡Gracias, ${lead.name}! 🙌 ¿A qué correo o número de WhatsApp te envío la propuesta con precios y tiempos?`;
      nextStage = "contact";
      break;
    }
    case "contact": {
      if (!lead.contact) {
        reply = `Necesito un correo o un número de WhatsApp para enviarte la propuesta. Ejemplo: "tucorreo@gmail.com" o "+58 412 0000000".`;
        nextStage = "contact";
        break;
      }
      reply = `Perfecto, anotado ✅ Ahora cuéntame en 1 o 2 frases qué necesitas exactamente (si tienes presupuesto y fecha ideal, mucho mejor). Con eso te doy el servicio exacto y el plan de trabajo.`;
      nextStage = "needs";
      break;
    }
    case "needs": {
      lead.needs = (message || lead.needs || "").slice(0, 400);
      if (!lead.needs || lead.needs.length < 5) {
        reply = `Dame aunque sea una línea con lo que necesitas (ej: "landing para mi tienda de comida con menú y WhatsApp").`;
        nextStage = "needs";
        break;
      }
      const rec = RECOMMENDATIONS[lead.service ?? "general"];
      reply = `Listo, ya tengo tu caso completo 🚀\n\n**Plan recomendado:** ${SERVICE_LABELS[lead.service ?? "general"]}\n${rec.line}\n💰 ${rec.price}\n\nGeneré tu resumen listo para enviar al equipo por WhatsApp. Toca el botón y en segundos te respondemos con precio final y fecha de inicio.`;
      nextStage = "handoff";
      readyForWhatsApp = true;
      break;
    }
    case "recommend":
    case "handoff":
    case "free":
    default: {
      if (lead.service && (wantsWhatsApp || wantsHuman || wantsPrice)) {
        const rec = RECOMMENDATIONS[lead.service];
        reply = `Aquí va claro:\n\n**${SERVICE_LABELS[lead.service]}** — ${rec.line}\n💰 ${rec.price}\n\nTe dejo el resumen listo para enviar a WhatsApp: el equipo responde normalmente en menos de 1 hora ⏱️`;
        readyForWhatsApp = true;
        nextStage = "handoff";
        break;
      }
      if (lead.service) {
        const rec = RECOMMENDATIONS[lead.service];
        reply = `Te ayudo con eso 👌 Para dejar tu solicitud cerrada necesito 2 datos rápidos:\n\n1. Tu nombre (o el de tu marca)\n2. Correo o WhatsApp de contacto${lead.name ? "" : ""}\n\nMientras tanto recuerda: **${SERVICE_LABELS[lead.service]}** — ${rec.price}.`;
        nextStage = lead.contact ? "needs" : lead.name ? "contact" : "name";
        break;
      }
      reply = INTEREST_MENU;
      nextStage = "interest";
      break;
    }
  }

  if (wantsHuman && !readyForWhatsApp) {
    reply += `\n\nSi prefieres hablar con una persona ya mismo, toca el botón y el resumen llega directo a WhatsApp 📲`;
    readyForWhatsApp = true;
    nextStage = "handoff";
  }

  const whatsappUrl = readyForWhatsApp ? buildWhatsAppUrl(lead) : undefined;

  return {
    reply,
    nextStage,
    lead,
    readyForWhatsApp,
    whatsappUrl,
  };
}

/* ------------------------------------------------------------
   3) CAPA OPENAI (opcional) — misma personalidad, redacción natural
   ------------------------------------------------------------ */
export async function callOpenAI(input: {
  history: ChatTurn[];
  stage: Stage;
  lead: LeadDraft;
}): Promise<Partial<FlowResult> & { reply: string; engine: "openai" } | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const context = [
    `ETAPA ACTUAL DEL FLUJO: ${input.stage}`,
    `DATOS YA CAPTURADOS: ${JSON.stringify(input.lead)}`,
    `REGLA: si ya tienes servicio + nombre + contacto, devuelve readyForWhatsApp=true y cierra hacia WhatsApp ${CONTACT.whatsappDisplay}.`,
  ].join("\n");

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.5,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: renderSystemPrompt() },
          { role: "system", content: context },
          ...input.history.slice(-12).map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      reply?: string;
      service?: ServiceKey;
      name?: string;
      contact?: string;
      needs?: string;
      readyForWhatsApp?: boolean;
    };
    if (!parsed.reply) return null;

    const lead: LeadDraft = {
      name: parsed.name || input.lead.name,
      contact: parsed.contact || input.lead.contact,
      service: parsed.service || input.lead.service,
      needs: parsed.needs || input.lead.needs,
    };
    const ready = Boolean(parsed.readyForWhatsApp) || Boolean(lead.contact && lead.name && lead.service);
    return { reply: parsed.reply, engine: "openai", lead, readyForWhatsApp: ready };
  } catch {
    return null;
  }
}

export function finalScore(lead: LeadDraft) {
  return scoreLead(lead);
}

export const ASSISTANT_INTRO = INTEREST_MENU;
