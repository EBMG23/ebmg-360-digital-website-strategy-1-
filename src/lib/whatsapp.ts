import { BRAND, CONTACT, SERVICE_LABELS, type ServiceKey } from "./site";

/**
 * ============================================================
 * SCRIPTS DE CONTACTO DIRECTO (WhatsApp · Instagram · TikTok)
 * Mensajes predeterminados listos para enviar. El objetivo:
 * que el lead no tenga que pensar qué escribir -> menos fricción.
 * ============================================================
 */

const HEADER = "Hola EBMG 360 Digital 👋";
const SIGN = "¿Me pueden dar el detalle y el precio? Gracias.";

export type ScriptKey = ServiceKey | "instagram" | "tiktok";

const WA_SCRIPTS: Record<ServiceKey, string> = {
  web: `${HEADER}
Vengo desde su página web y me interesa el **Desarrollo Web / Sistemas**.

• Lo que necesito: (landing page / sitio corporativo / sistema web a medida / e-commerce)
• Mi negocio o marca: (nombre y rubro)
• ¿Ya tengo dominio y logo?: Sí / No
• Presupuesto aproximado: (USD)
• Fecha ideal de lanzamiento: (fecha)

Mi correo o WhatsApp alternativo: (dato)
${SIGN}`,

  ia: `${HEADER}
Vengo desde su página web y me interesa la **Academia IA: Cursos de Inteligencia Artificial y Programación Moderna**.

• Curso de interés: (Modelos de IA / Programación + IA / IA para Estudiantes)
• Mi nivel actual: (cero / básico / intermedio)
• ¿Individual o grupal?: (opción)
• Horario preferido: (mañana / tarde / noche)
• Objetivo: (aplicarlo a mi negocio, emprender, mejorar notas, etc.)

Mi correo o WhatsApp alternativo: (dato)
${SIGN}`,

  diseno: `${HEADER}
Vengo desde su página web y me interesa el **Diseño Gráfico / Identidad Visual de Marca**.

• Servicio: (logo + manual de marca / kit de redes / flyers / presentación corporativa)
• Mi marca o proyecto: (nombre y giro)
• Referencias que me gustan: (enlace o descripción)
• Cantidad de piezas aproximadas: (número)

Mi correo o WhatsApp alternativo: (dato)
${SIGN}`,

  academico: `${HEADER}
Vengo desde su página web y soy **estudiante**. Necesito apoyo académico / tecnológico.

• Nivel: (bachillerato / universitario) · Carrera o materia: (dato)
• Proyecto: (tesis / monografía / proyecto científico-tecnológico / defensa oral)
• Tema o avance que tengo: (resumen corto)
• Formato que necesito: (documento APA / diapositivas / infografía / mapa mental / prototipo)
• Fecha de entrega o defensa: (fecha)

Mi correo o WhatsApp alternativo: (dato)
${SIGN}`,

  general: `${HEADER}
Vengo desde su página web y quiero un **presupuesto general**.

• Tipo de solución que busco: (web / IA y automatización / diseño / apoyo académico / varios)
• Detalle de lo que necesito: (resumen)
• Para quién es: (negocio / marca personal / proyecto estudiantil)
• Presupuesto aproximado: (USD)
• Cuándo lo necesito: (fecha)

Mi correo o WhatsApp alternativo: (dato)
${SIGN}`,
};

export const SOCIAL_SCRIPTS = {
  instagram: `${HEADER}
Te encontré en Instagram. Me interesa una solución digital 360° para mi negocio/marca/proyecto académico.

• Servicio: (web / IA y cursos / diseño / académico)
• Detalle: (resumen)
• Presupuesto aproximado: (USD)

Mi correo o WhatsApp: (dato)`,
  tiktok: `${HEADER}
Te encontré en TikTok. Quiero saber precios de:

• Servicio: (web / IA y cursos / diseño / académico)
• Detalle: (resumen)
• Presupuesto aproximado: (USD)

Mi correo o WhatsApp: (dato)`,
} as const;

export function getWaScript(service: ServiceKey) {
  return WA_SCRIPTS[service];
}

export function getScript(key: ScriptKey) {
  if (key === "instagram") return SOCIAL_SCRIPTS.instagram;
  if (key === "tiktok") return SOCIAL_SCRIPTS.tiktok;
  return WA_SCRIPTS[key];
}

/** Mensaje que el bot arma al final del flujo de calificación de leads. */
export function buildLeadSummaryMessage(input: {
  name: string;
  contact: string;
  service: ServiceKey;
  needs: string;
}) {
  return [
    `${HEADER} — soy *${input.name || "un cliente"}*.`,
    `Llegué por el *Asistente Virtual IA (EBMG Bot 360)* de su web.`,
    "",
    `🎯 *Servicio:* ${SERVICE_LABELS[input.service] ?? "Solución digital 360°"}`,
    `🧾 *Resumen de mi necesidad:* ${input.needs || "Quiero una asesoría para definirlo."}`,
    `📩 *Contacto:* ${input.contact || "por este mismo chat"}`,
    "",
    `Quedo atento(a) a la propuesta, tiempos y precio. 🚀`,
    `— ${BRAND.name}`,
  ].join("\n");
}

export const COPY_INSTRUCTIONS = {
  instagram: "Toca para copiar y pégalo en el DM de Instagram",
  tiktok: "Toca para copiar y pégalo en el chat de TikTok",
} as const;

export const CONTACT_URLS = {
  whatsapp: `https://wa.me/${CONTACT.whatsappNumber}`,
  instagram: CONTACT.instagramUrl,
  tiktok: CONTACT.tiktokUrl,
} as const;
