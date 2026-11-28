import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, CONTACT, SERVICES, waLink, type ServiceKey } from "@/lib/site";
import { getScript, getWaScript, SOCIAL_SCRIPTS } from "@/lib/whatsapp";
import { renderSystemPrompt } from "@/lib/assistant";
import { CopyButton } from "@/components/CopyButton";
import { Eyebrow, SectionShell } from "@/components/ui";

export const metadata: Metadata = {
  title: "Plan Estratégico, Asistente IA y Guía UI/UX",
  description:
    "Arquitectura, copywriting, scripts de contacto, system prompt del asistente de voz IA y guía de diseño UI/UX del sitio oficial de EBMG 360 Digital.",
  robots: { index: false, follow: false },
};

const PALETTE = [
  { hex: "#04081C", name: "Ink (fondo base)", use: "Fondo principal, modo oscuro, contraste AA con textos claros" },
  { hex: "#070D20", name: "Ink Soft", use: "Secciones alternas, footer, bandas de contenido" },
  { hex: "#0B1226", name: "Surface", use: "Tarjetas y paneles primarios" },
  { hex: "#111B36", name: "Surface 2", use: "Tarjetas destacadas, hover, paneles del chatbot" },
  { hex: "#1E2C4F", name: "Line", use: "Bordes, divisores, contenedores" },
  { hex: "#17A2FF", name: "Electric Blue", use: "Acento principal, íconos, links, degradados" },
  { hex: "#1E5BFF", name: "Deep Blue", use: "Botones de acción, branding, inicio de degradados" },
  { hex: "#33E0FF", name: "Aqua", use: "Micro-textos de acento, badges, detalles brillantes" },
  { hex: "#D8E3F6", name: "Silver", use: "Texto de lectura larga" },
  { hex: "#25D366", name: "WhatsApp Green", use: "Exclusivo para CTA de WhatsApp (patrón mental ya aprendido)" },
];

const FONTS = [
  { name: "Sora (Google Fonts)", role: "Titulares / display", detail: "Pesos 700–800 · geométrica, tecnológica, futurista sin perder legibilidad" },
  { name: "Inter (Google Fonts)", role: "Cuerpo y UI", detail: "Pesos 400–600 · máxima legibilidad en pantalla, ideal para landing de conversión" },
  { name: "JetBrains Mono (Google Fonts)", role: "Datos técnicos / código", detail: "Bloques de código, métricas, etiquetas tipo 'terminal' que refuerzan el tono tech" },
];

const FLOW_TREE = [
  {
    node: "N0 · ENTRADA",
    trigger: "El usuario abre el widget y dice algo (texto o voz).",
    branches: [
      "¿Intención = Web/Sistemas? → N1-WEB",
      "¿Intención = IA/Cursos? → N1-IA",
      "¿Intención = Diseño/Marca? → N1-DISEÑO",
      "¿Intención = Académico? → N1-ACADÉMICO",
      "Duda / pregunta de precio → N-EDUCA (mostrar rango + pregunta de cierre)",
    ],
  },
  {
    node: "N1 · CLASIFICACIÓN",
    trigger: "Confirma el pilar y entrega el beneficio + rango de precio.",
    branches: [
      "Guarda `service` en memoria de sesión",
      "Pregunta: '¿A nombre de quién reservo tu solicitud?' → N2",
    ],
  },
  {
    node: "N2 · NOMBRE",
    trigger: "Captura nombre o marca. Regex + validación humana.",
    branches: ["Nombre válido → guarda `name` → N3", "No válido → re-pregunta con ejemplo (máx. 2 veces)"],
  },
  {
    node: "N3 · CONTACTO",
    trigger: "Captura correo o teléfono/WhatsApp (regex email/phone).",
    branches: ["Dato válido → guarda `contact` → N4", "Se niega → ofrece continuar solo con WhatsApp"],
  },
  {
    node: "N4 · NECESIDAD",
    trigger: "Pide 1–2 frases del proyecto, presupuesto y fecha.",
    branches: ["Texto ≥ 5 caracteres → guarda `needs` → N5", "Silencio → ofrece 3 ejemplos rápidos para elegir"],
  },
  {
    node: "N5 · PROPUESTA",
    trigger: "Nombra servicio exacto + beneficio + rango de precio + garantía de respuesta.",
    branches: ["Genera el resumen → N6", "Objeción de precio → N-OBJECIÓN"],
  },
  {
    node: "N6 · HANDOFF",
    trigger: "Muestra botón verde: 'Enviar resumen por WhatsApp'.",
    branches: [
      "Clic → wa.me/584129126548?text=<resumen>",
      "No actúa en 30 s → repite enlace + 1 prueba social",
      "Pide humano → mismo enlace con mensaje 'quiero hablar con una persona'",
    ],
  },
  {
    node: "N-OBJECIÓN",
    trigger: "'Está caro', 'lo voy a pensar', 'no tengo tiempo'.",
    branches: [
      "Costo de oportunidad + versión de menor alcance",
      "Cupo reservado por 24 h + anticipo",
      "Agendar llamada de 10 min (mismo enlace WhatsApp)",
    ],
  },
];

const TECH_STACK = [
  {
    layer: "Frontend / Voz",
    stack: "Next.js 16 (App Router) + Tailwind CSS 4 + Web Speech API",
    why: "SSR/SSG para SEO y velocidad, componentes cliente para el chat, `SpeechRecognition` para dictado sin costo de API y `speechSynthesis` para que el bot responda en voz.",
  },
  {
    layer: "Cerebro conversacional",
    stack: "API Route `/api/chat` → OpenAI (gpt-4o-mini, JSON mode) + motor de flujo determinista de respaldo",
    why: "Si hay `OPENAI_API_KEY`, el modelo redacta con la personalidad del System Prompt y extrae los datos del lead; si no, la máquina de estados garantiza la captura 100% de las veces.",
  },
  {
    layer: "Voz humana en tiempo real (opcional)",
    stack: "Vapi.ai / ElevenLabs / Whisper API / OpenAI Realtime",
    why: "ElevenLabs para una voz de marca consistente, Whisper para transcripción robusta con acento venezolano, Vapi.ai si quieres agente de voz entrante por teléfono en el futuro.",
  },
  {
    layer: "Datos y leads",
    stack: "PostgreSQL + Drizzle ORM (tablas `leads`, `chat_messages`, `testimonials`)",
    why: "Toda conversación queda auditada para re-entrenar prompts y medir conversión; los leads caen en un panel interno sin depender de terceros.",
  },
  {
    layer: "Automatizaciones",
    stack: "Make.com / n8n + WhatsApp Business Cloud API",
    why: "Notificación instantánea de lead nuevo, respuesta automática fuera de horario, recordatorio de seguimiento a 24 h y 72 h.",
  },
  {
    layer: "No-code rápido (alternativa)",
    stack: "Typebot o Voiceflow embebido + Google Sheets",
    why: "Si necesitas lanzar en 48 h sin programar: Typebot embebido en el iframe del widget y Sheets como CRM ligero. Menos control, más velocidad.",
  },
];

const ARCH_COMPARISON = [
  {
    option: "Recomendado: Next.js + Tailwind + Postgres (este sitio)",
    pros: ["SEO y velocidad máximos", "Chatbot con voz nativa y sin costo por mensaje", "Panel de leads propio", "Escala a e-commerce y sistemas a medida"],
    cons: ["Requiere desarrollo inicial (ya resuelto con este código)"],
    badge: "Elegido",
  },
  {
    option: "WordPress + Elementor + Make + OpenAI",
    pros: ["Lanzamiento muy rápido", "Gestor de contenido amigable", "Muchos plugins"],
    cons: ["Costos de plugins/hosting crecientes", "Widget de voz limitado", "Riesgo de rendimiento y seguridad"],
    badge: "Plan B",
  },
  {
    option: "Webflow + Typebot + Sheets",
    pros: ["Diseño visual sin código", "Typebot para flujo guiado"],
    cons: ["Suscripción mensual en USD", "Poca flexibilidad backend", "Datos dispersos"],
    badge: "Opción visual",
  },
];

const KPIS = [
  { kpi: "Tasa de apertura del widget", meta: "≥ 25% de las sesiones" },
  { kpi: "Conversación → lead con contacto", meta: "≥ 45%" },
  { kpi: "Lead → clic a WhatsApp", meta: "≥ 60%" },
  { kpi: "Tiempo de primera respuesta", meta: "< 60 minutos" },
  { kpi: "Cierre de venta (lead → cliente)", meta: "≥ 12% del total de leads" },
  { kpi: "Ticket promedio", meta: "≥ $150 USD" },
];

function Panel({
  title,
  kicker,
  children,
  id,
}: {
  title: string;
  kicker: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <SectionShell id={id} className="!py-14">
      <div className="rounded-3xl border border-line bg-surface/40 p-6 sm:p-10">
        <Eyebrow>{kicker}</Eyebrow>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
        <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted">{children}</div>
      </div>
    </SectionShell>
  );
}

function ScriptBlock({ label, message, url }: { label: string; message: string; url: string }) {
  return (
    <div className="rounded-2xl border border-line bg-ink/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-sm font-bold text-white">{label}</h4>
        <div className="flex gap-2">
          <CopyButton text={message} />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-2 text-xs font-bold text-white"
          >
            Probar enlace
          </a>
        </div>
      </div>
      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line/70 bg-black/40 p-4 font-mono text-[11px] leading-relaxed text-silver">
        {message}
      </pre>
      <p className="mt-3 break-all font-mono text-[10px] text-aqua">{url}</p>
    </div>
  );
}

export default function EstrategiaPage() {
  const scripts: { label: string; key: ServiceKey }[] = [
    { label: "1 · Desarrollo Web / Sistemas", key: "web" },
    { label: "2 · Cursos de IA y Programación", key: "ia" },
    { label: "3 · Diseño Gráfico / Identidad", key: "diseno" },
    { label: "4 · Proyectos Académicos / Estudiantes", key: "academico" },
    { label: "5 · Presupuesto general", key: "general" },
  ];

  return (
    <div className="pt-28 lg:pt-36">
      <SectionShell className="!pb-8">
        <div className="rounded-3xl border border-line bg-gradient-to-br from-deep/20 via-surface/60 to-electric/10 p-8 sm:p-12">
          <Eyebrow>Documento de estrategia · uso interno</Eyebrow>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Arquitectura, copywriting y sistema de captación de <span className="text-gradient-blue">{BRAND.name}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base text-muted">
            Este documento contiene la identidad verbal, el mapa del sitio, los textos de venta, los scripts de contacto
            directo, el System Prompt y la especificación técnica del Asistente de Voz IA, además de la guía de diseño
            UI/UX y la recomendación de stack. Es la misma estrategia implementada en esta web.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#identidad" className="rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold text-silver hover:border-electric/60">
              Identidad & copy
            </a>
            <a href="#scripts" className="rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold text-silver hover:border-electric/60">
              Scripts WhatsApp
            </a>
            <a href="#asistente" className="rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold text-silver hover:border-electric/60">
              Asistente IA
            </a>
            <a href="#uiux" className="rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold text-silver hover:border-electric/60">
              Guía UI/UX
            </a>
            <a href="#arquitectura" className="rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold text-silver hover:border-electric/60">
              Arquitectura
            </a>
          </div>
        </div>
      </SectionShell>

      {/* 1. IDENTIDAD + SITEMAP + COPY */}
      <Panel id="identidad" kicker="1 · Identidad, copywriting y sitemap" title="Propuesta de Valor Única, slogan y textos de venta listos para publicar">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-electric/40 bg-electric/10 p-5 lg:col-span-2">
            <h3 className="font-display text-lg font-bold text-white">Slogan principal</h3>
            <p className="mt-2 font-display text-xl text-gradient">
              “Tecnología que impulsa tu negocio, tu marca y tu proyecto académico.”
            </p>
            <h3 className="mt-6 font-display text-lg font-bold text-white">Slogans de apoyo por canal</h3>
            <ul className="mt-2 space-y-1.5">
              <li>• Instagram: “Diseñamos tu presencia digital de principio a fin. 360° significa eso.”</li>
              <li>• TikTok: “Tu web en 7 días. Con IA. Sin excusas.”</li>
              <li>• WhatsApp: “Cuéntame tu idea y te doy precio hoy mismo.”</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <h3 className="font-display text-lg font-bold text-white">UVP (Propuesta de Valor Única)</h3>
            <p className="mt-2">
              EBMG 360 Digital es la única agencia en la que <strong className="text-silver">desarrollo web, inteligencia
              artificial, diseño gráfico, formación tecnológica y apoyo académico</strong> se entregan por un mismo equipo,
              con precio fijo, avances cada 48 horas y un asistente IA que atiende 24/7 hasta llevarte a WhatsApp.
            </p>
            <p className="mt-3">En una frase: <strong className="text-aqua">“Un solo equipo, una sola factura, todo tu mundo digital.”</strong></p>
          </div>
        </div>

        <h3 className="pt-4 font-display text-xl font-bold text-white">Sitemap implementado</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <p className="font-mono text-xs text-aqua">/ (Home)</p>
            <ol className="mt-3 space-y-1.5">
              {[
                "Header fijo: logo + nav + Instagram + TikTok + botón WhatsApp",
                "Hero: H1 + UVP + CTA doble (WhatsApp / Bot IA) + métricas de confianza",
                "Tarjeta viva del Asistente + logo flotante",
                "Servicios 360° (4 pilares, cada uno con CTA propio)",
                "Academia IA (3 cursos + bono masterclass gratuita)",
                "Proyectos Académicos (4 entregables + checklist de lo que recibe)",
                "Portafolio con métricas de resultado",
                "Proceso en 4 pasos",
                "Testimonios (desde base de datos)",
                "FAQ + Formulario de presupuesto + CTA final",
                "Footer: servicios, navegación y bloque de contacto directo",
              ].map((item, i) => (
                <li key={item} className="flex gap-3">
                  <span className="font-mono text-[11px] text-electric">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <p className="font-mono text-xs text-aqua">Rutas secundarias y roadmap</p>
            <ul className="mt-3 space-y-2">
              <li>• <span className="font-mono text-silver">/estrategia</span> — este documento (no indexado)</li>
              <li>• <span className="font-mono text-silver">/admin</span> — panel de leads con código de acceso</li>
              <li>• <span className="font-mono text-silver">/api/chat</span> — cerebro del asistente (POST)</li>
              <li>• <span className="font-mono text-silver">/api/leads</span> — alta y lectura de leads (POST/GET)</li>
              <li>• <span className="font-mono text-silver">/api/health</span> — healthcheck de base de datos</li>
              <li className="text-muted">Fase 2 sugerida: <span className="font-mono">/cursos/[slug]</span>, <span className="font-mono">/portafolio/[slug]</span>, <span className="font-mono">/blog</span>, <span className="font-mono">/gracias</span> (tracking de conversión), <span className="font-mono">/legal</span>.</li>
            </ul>
          </div>
        </div>

        <h3 className="pt-4 font-display text-xl font-bold text-white">Banco de copy listo para usar</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <h4 className="font-display text-sm font-bold text-white">H1 (actual)</h4>
            <p className="mt-2 text-silver">“Tu web, tu marca y tu contenido hechos con IA y listos para vender.”</p>
            <h4 className="mt-5 font-display text-sm font-bold text-white">Variantes para test A/B</h4>
            <ul className="mt-2 space-y-2">
              <li>“De la idea a tu web vendiendo en 7 días. Con IA y criterio humano.”</li>
              <li>“Tu negocio digital completo: web, IA, diseño y formación. Un solo equipo.”</li>
              <li>“Cada día sin presencia digital, tu competencia se lleva tus clientes.”</li>
            </ul>
            <h4 className="mt-5 font-display text-sm font-bold text-white">CTAs por nivel de temperatura</h4>
            <ul className="mt-2 space-y-1.5">
              <li>• Frío: “Cotizar por WhatsApp” · “Presupuesto gratuito”</li>
              <li>• Tibio: “Hablar con EBMG Bot 360” · “Ver portafolio”</li>
              <li>• Caliente: “Reservar mi cupo gratis” · “Enviar mi proyecto”</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <h4 className="font-display text-sm font-bold text-white">Viñetas de beneficio por pilar</h4>
            <ul className="mt-3 space-y-4">
              {SERVICES.map((service) => (
                <li key={service.key}>
                  <p className="font-semibold text-silver">{service.icon} {service.title}</p>
                  <p className="text-muted">{service.headline} — {service.bullets[0]}</p>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 font-display text-sm font-bold text-white">Fórmula de cierre (usar en DM)</h4>
            <p className="mt-2">
              Beneficio concreto + prueba + riesgo cero + acción de 1 clic: <em className="text-aqua">“Te entrego la landing en 7 días
              (como a María, que duplicó pedidos). Precio fijo, sin sorpresas. Toca aquí y te contesto hoy mismo.”</em>
            </p>
          </div>
        </div>
      </Panel>

      {/* 2. SCRIPTS */}
      <Panel id="scripts" kicker="2 · Mensajes automatizados" title="Scripts de contacto directo con enlaces wa.me listos para usar">
        <p>
          Cada enlace abre WhatsApp con el mensaje ya escrito, en el contexto correcto. Regla de oro: el cliente nunca
          debe pensar qué escribir. Los scripts de Instagram y TikTok se copian al portapapeles porque esas plataformas
          no permiten pre-cargar el DM por URL.
        </p>
        <div className="space-y-4">
          {scripts.map((script) => (
            <ScriptBlock
              key={script.key}
              label={script.label}
              message={getWaScript(script.key)}
              url={waLink(getWaScript(script.key))}
            />
          ))}
          <ScriptBlock label="6 · Mensaje del Bot al cerrar (resumen del lead)" message={getScript("general")} url={waLink(getScript("general"))} />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-ink/60 p-5">
              <h4 className="font-display text-sm font-bold text-white">Instagram · {CONTACT.instagramHandle}</h4>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line/70 bg-black/40 p-4 font-mono text-[11px] text-silver">{SOCIAL_SCRIPTS.instagram}</pre>
              <CopyButton text={SOCIAL_SCRIPTS.instagram} className="mt-3" />
            </div>
            <div className="rounded-2xl border border-line bg-ink/60 p-5">
              <h4 className="font-display text-sm font-bold text-white">TikTok · {CONTACT.tiktokHandle}</h4>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line/70 bg-black/40 p-4 font-mono text-[11px] text-silver">{SOCIAL_SCRIPTS.tiktok}</pre>
              <CopyButton text={SOCIAL_SCRIPTS.tiktok} className="mt-3" />
            </div>
          </div>
        </div>
      </Panel>

      {/* 3. ASISTENTE IA */}
      <Panel id="asistente" kicker="3 · Especificación técnica" title="EBMG Bot 360 — asistente de voz y chat, flujo y System Prompt">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Entrada dual", d: "Texto (textarea) + Voz (`SpeechRecognition`, es-VE) con transcripción intermedia y envío automático al reconocer frase final." },
            { t: "Salida dual", d: "Texto con formato ligero + voz sintetizada (`speechSynthesis`, idioma es) activable con el botón 🔊 del header del widget." },
            { t: "Calificación de lead", d: "Máquina de estados con extracción de nombre, contacto, servicio y necesidad; puntuación 0–100 guardada en PostgreSQL." },
          ].map((item) => (
            <div key={item.t} className="rounded-2xl border border-line bg-ink/60 p-5">
              <h4 className="font-display text-sm font-bold text-white">{item.t}</h4>
              <p className="mt-2">{item.d}</p>
            </div>
          ))}
        </div>

        <h3 className="pt-4 font-display text-xl font-bold text-white">Árbol de decisiones del flujo</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FLOW_TREE.map((node) => (
            <div key={node.node} className="rounded-2xl border border-line bg-ink/60 p-5">
              <p className="font-mono text-[11px] font-bold text-aqua">{node.node}</p>
              <p className="mt-2 text-silver">{node.trigger}</p>
              <ul className="mt-3 space-y-1.5 text-xs">
                {node.branches.map((branch) => (
                  <li key={branch} className="flex gap-2">
                    <span className="text-electric">→</span>
                    <span>{branch}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="pt-4 font-display text-xl font-bold text-white">Implementación front / back</h3>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="bg-ink/80 text-aqua">
              <tr>
                <th className="px-4 py-3 font-semibold">Capa</th>
                <th className="px-4 py-3 font-semibold">Stack recomendado</th>
                <th className="px-4 py-3 font-semibold">Por qué</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60 bg-ink/40">
              {TECH_STACK.map((row) => (
                <tr key={row.layer}>
                  <td className="px-4 py-3 font-semibold text-silver">{row.layer}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-silver">{row.stack}</td>
                  <td className="px-4 py-3 text-muted">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="pt-4 font-display text-xl font-bold text-white">System Prompt oficial de EBMG Bot 360</h3>
        <p>
          Este es el prompt que se envía al modelo en cada turno (junto con la etapa del flujo y los datos ya capturados).
          Cópialo tal cual en OpenAI, Gemini, Claude, Vapi.ai o Voiceflow: mantiene el tono, el catálogo, el manejo de
          objeciones y el objetivo de venta.
        </p>
        <div className="rounded-2xl border border-electric/40 bg-black/50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] text-aqua">system_prompt.md · {renderSystemPrompt().length} caracteres</p>
            <CopyButton text={renderSystemPrompt()} label="Copiar System Prompt" />
          </div>
          <pre className="mt-4 max-h-[420px] overflow-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-silver">
            {renderSystemPrompt()}
          </pre>
        </div>
      </Panel>

      {/* 4. UI/UX */}
      <Panel id="uiux" kicker="4 · Guía de diseño UI/UX" title="Paleta, tipografía y ubicación estratégica de los botones">
        <h3 className="font-display text-lg font-bold text-white">Paleta de color (modo oscuro futurista)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PALETTE.map((color) => (
            <div key={color.hex} className="rounded-2xl border border-line bg-ink/60 p-3">
              <div className="h-14 w-full rounded-xl border border-line" style={{ backgroundColor: color.hex }} />
              <p className="mt-3 font-mono text-xs text-silver">{color.hex}</p>
              <p className="text-xs font-semibold text-white">{color.name}</p>
              <p className="mt-1 text-[11px] leading-snug text-muted">{color.use}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-line bg-ink/60 p-5">
          <p className="font-semibold text-silver">Reglas de uso</p>
          <ul className="mt-2 space-y-1.5">
            <li>• 60% fondo oscuro · 30% superficies · 10% acento eléctrico. El azul nunca compite con el verde de WhatsApp.</li>
            <li>• Degradados oficiales: `from #1E5BFF → #17A2FF → #33E0FF` en botones primarios y textos de acento.</li>
            <li>• Contraste mínimo AA (4.5:1): texto `#D8E3F6` sobre `#04081C`; micro-textos con `#8EA3C7` no menores a 11px.</li>
            <li>• El verde WhatsApp solo aparece en CTA de contacto directo: refuerza el recuerdo y sube el clic.</li>
          </ul>
        </div>

        <h3 className="font-display text-lg font-bold text-white">Tipografía</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {FONTS.map((font) => (
            <div key={font.name} className="rounded-2xl border border-line bg-ink/60 p-5">
              <p className="font-display text-base font-bold text-white">{font.name}</p>
              <p className="text-xs uppercase tracking-wider text-aqua">{font.role}</p>
              <p className="mt-2 text-xs text-muted">{font.detail}</p>
            </div>
          ))}
        </div>

        <h3 className="font-display text-lg font-bold text-white">Mapa de ubicación de botones sociales</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <ul className="space-y-2 rounded-2xl border border-line bg-ink/60 p-5">
            <li>🟢 <strong className="text-silver">WhatsApp flotante</strong>: abajo-izquierda, aparece tras 220 px de scroll, con tooltip “Respondemos en menos de 1 hora”.</li>
            <li>🤖 <strong className="text-silver">Asistente IA</strong>: abajo-derecha, siempre visible con anillo pulsante; abre el panel de chat y voz.</li>
            <li>📸 <strong className="text-silver">Instagram + TikTok</strong>: iconos en el header desktop, en el menú móvil y repetidos en el footer como tarjetas con el handle visible.</li>
            <li>🟦 <strong className="text-silver">CTA WhatsApp en header</strong>: siempre presente (“Cotizar ahora”), es el botón con mayor prioridad visual del sitio.</li>
            <li>🔁 <strong className="text-silver">Repeticiones</strong>: cada pilar de servicio, cada curso y el bloque final tienen su propio CTA con mensaje ya contextualizado.</li>
          </ul>
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <p className="font-semibold text-silver">Principios UX aplicados</p>
            <ul className="mt-2 space-y-1.5">
              <li>• Máximo 1 acción principal por bloque visual.</li>
              <li>• Fricción cero: 0 formularios obligatorios largos; el bot pide datos por pasos.</li>
              <li>• Prueba social cerca del CTA (métricas en portafolio, testimonios antes del formulario).</li>
              <li>• Accesibilidad: contraste AA, foco visible, `aria-label` en iconos, `prefers-reduced-motion` respetado.</li>
              <li>• Mobile-first: widget a pantalla casi completa en móvil y teclado numérico para teléfonos.</li>
            </ul>
          </div>
        </div>
      </Panel>

      {/* 5. ARQUITECTURA */}
      <Panel id="arquitectura" kicker="5 · Arquitectura técnica" title="Stack recomendado, modelo de datos y roadmap de conversión">
        <div className="grid gap-4 md:grid-cols-3">
          {ARCH_COMPARISON.map((option) => (
            <div
              key={option.option}
              className={`rounded-2xl border p-5 ${
                option.badge === "Elegido" ? "border-electric/60 bg-electric/10" : "border-line bg-ink/60"
              }`}
            >
              <span className="rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-aqua">
                {option.badge}
              </span>
              <p className="mt-3 font-display text-sm font-bold text-white">{option.option}</p>
              <ul className="mt-3 space-y-1 text-xs">
                {option.pros.map((pro) => (
                  <li key={pro} className="text-muted">+ {pro}</li>
                ))}
                {option.cons.map((con) => (
                  <li key={con} className="text-muted/80">– {con}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <h4 className="font-display text-sm font-bold text-white">Modelo de datos (PostgreSQL + Drizzle)</h4>
            <ul className="mt-3 space-y-2 font-mono text-[11px] text-silver">
              <li><span className="text-aqua">leads</span>: id, name, contact, service, needs, source, channel, stage, score, created_at</li>
              <li><span className="text-aqua">chat_messages</span>: id, session_id, role, content, engine, created_at</li>
              <li><span className="text-aqua">testimonials</span>: id, name, role, quote, rating, service, featured</li>
            </ul>
            <p className="mt-3 text-xs text-muted">
              El campo `source` distingue si el lead vino del bot, del formulario, de un clic a WhatsApp o del widget de voz;
              con eso medimos qué canal vende más y se reasigna presupuesto de contenido.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-ink/60 p-5">
            <h4 className="font-display text-sm font-bold text-white">KPIs a vigilar desde el día 1</h4>
            <ul className="mt-3 space-y-2 text-xs">
              {KPIS.map((kpi) => (
                <li key={kpi.kpi} className="flex justify-between gap-3">
                  <span className="text-muted">{kpi.kpi}</span>
                  <span className="font-semibold text-aqua">{kpi.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-ink/60 p-5">
          <h4 className="font-display text-sm font-bold text-white">Roadmap 30 / 60 / 90 días</h4>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              { t: "Días 1–30", items: ["Publicar esta web y conectar dominio", "Configurar WhatsApp Business + respuestas rápidas", "Activar notificación instantánea de lead nuevo", "Publicar 3 testimonios reales con video corto"] },
              { t: "Días 31–60", items: ["Landing propia por cada curso (/cursos/[slug])", "Blog SEO: 8 artículos de intención comercial", "Retargeting en Instagram con audiencia del widget", "Automatizar recordatorio de seguimiento 24h/72h"] },
              { t: "Días 61–90", items: ["Añadir pagos en línea (Stripe/Paypal)", "Modo voz entrante con Vapi.ai para llamadas", "Panel de leads con embudo y etiquetas", "Programa de referidos con cupón"] },
            ].map((phase) => (
              <div key={phase.t}>
                <p className="font-mono text-xs text-aqua">{phase.t}</p>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2 text-muted">
                      <span className="text-electric">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/" className="rounded-xl bg-gradient-to-r from-deep to-electric px-6 py-3 text-sm font-bold text-white shadow-glow">
            Ver la web implementada
          </Link>
          <Link href="/admin" className="rounded-xl border border-line bg-white/5 px-6 py-3 text-sm font-semibold text-silver hover:border-electric/60">
            Abrir panel de leads
          </Link>
          <a
            href={waLink(getWaScript("general"))}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-line bg-white/5 px-6 py-3 text-sm font-semibold text-silver hover:border-electric/60"
          >
            Contactar por WhatsApp
          </a>
        </div>
      </Panel>
    </div>
  );
}
