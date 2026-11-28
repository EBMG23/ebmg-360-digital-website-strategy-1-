/**
 * EBMG 360 DIGITAL — Fuente única de verdad de marca, contacto y catálogo.
 * Todo lo demás (UI, bot, scripts, footer) se alimenta de este archivo.
 */

export const BRAND = {
  name: "EBMG 360 Digital",
  short: "EBMG 360",
  slogan: "Tecnología que impulsa tu negocio, tu marca y tu proyecto académico.",
  tagline: "Soluciones digitales 360°: Web, IA, Diseño y Formación.",
  logo: "/images/ebmg-logo.png",
  ogImage: "/images/ebmg-og.jpg",
  year: new Date().getFullYear(),
  email: "ebmg360digital@gmail.com",
} as const;

export const CONTACT = {
  whatsappNumber: "584129126548",
  whatsappDisplay: "+58 412 912 6548",
  instagramHandle: "@ezequielbenjamin1202",
  instagramUrl: "https://instagram.com/ezequielbenjamin1202",
  tiktokHandle: "@ezequielmedina630",
  tiktokUrl: "https://tiktok.com/@ezequielmedina630",
} as const;

export type ServiceKey = "web" | "ia" | "diseno" | "academico" | "general";

export const SERVICE_LABELS: Record<ServiceKey, string> = {
  web: "Desarrollo Web & Sistemas",
  ia: "Cursos de IA & Programación",
  diseno: "Diseño Gráfico & Identidad",
  academico: "Proyectos Académicos",
  general: "Presupuesto General",
};

/** Construye un enlace wa.me con mensaje predeterminado ya escrito. */
export function waLink(message: string, service?: ServiceKey) {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  const payload = message.trim();
  return `${base}?text=${encodeURIComponent(payload)}`;
}

export function instagramLink(message?: string) {
  // Instagram no permite pre-cargar DM por URL de forma estable; el texto se copia al portapapeles.
  return CONTACT.instagramUrl;
}

export function tiktokLink(message?: string) {
  return CONTACT.tiktokUrl;
}

export const NAV_LINKS = [
  { href: "/#servicios", label: "Servicios 360°" },
  { href: "/#cursos", label: "Academia IA" },
  { href: "/#academico", label: "Proyectos Académicos" },
  { href: "/#portafolio", label: "Portafolio" },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/estrategia", label: "Plan Estratégico" },
] as const;

export const SERVICES = [
  {
    key: "web" as ServiceKey,
    icon: "🌐",
    kicker: "Emprendedores y Empresas",
    title: "Desarrollo Web & Sistemas",
    headline: "Tu negocio, abierto 24/7 y vendiendo solo.",
    description:
      "Páginas web, landing pages y sistemas web a la medida: catálogos, reservas, facturación, paneles administrativos e integraciones con WhatsApp e IA.",
    bullets: [
      "Landing pages de alta conversión listas en 7 días",
      "Sistemas web personalizados con panel de control",
      "Integración de chatbot IA y WhatsApp Business",
      "SEO técnico + velocidad + diseño responsivo",
      "Dominio, hosting y mantenimiento gestionados",
    ],
    price: "Desde $120 · Landing | $350+ · Sistema a medida",
  },
  {
    key: "ia" as ServiceKey,
    icon: "🤖",
    kicker: "Automatización con IA",
    title: "Contenido Automatizado con IA",
    headline: "Una máquina de contenido que trabaja por ti.",
    description:
      "Flujos de creación automatizada con ChatGPT, Gemini y Claude: textos de venta, publicaciones, guiones, imágenes y videos para tus redes.",
    bullets: [
      "Calendario de contenido mensual generado con IA",
      "Flyers comerciales y creatividades de alto impacto",
      "Guiones para reels, TikTok y YouTube Shorts",
      "Agentes de atención al cliente 24/7",
      "Plantillas de prompts personalizadas para tu nicho",
    ],
    price: "Desde $45 · Paquete de contenido mensual",
  },
  {
    key: "diseno" as ServiceKey,
    icon: "🎨",
    kicker: "Marcas Personales y Profesionales",
    title: "Diseño Gráfico & Identidad",
    headline: "Que tu marca se vea como el profesional que eres.",
    description:
      "Identidad visual completa, branding omnicanal, logo, manual de marca y piezas gráficas coherentes en todas tus plataformas.",
    bullets: [
      "Logo + manual de identidad de marca",
      "Kit de redes: portadas, plantillas y stories",
      "Flyers publicitarios de alto impacto visual",
      "Presentaciones y material corporativo",
      "Presencia omnicanal alineada (IG, TikTok, WhatsApp)",
    ],
    price: "Desde $60 · Identidad básica | $180+ · Marca completa",
  },
  {
    key: "academico" as ServiceKey,
    icon: "🎓",
    kicker: "Estudiantes: Bachillerato y Universidad",
    title: "Apoyo Académico & Proyectos",
    headline: "Aprobar, defender y brillar con tu proyecto.",
    description:
      "Tesis, monografías, proyectos científicos-tecnológicos y material visual educativo avanzado con normas APA y apoyo en la defensa.",
    bullets: [
      "Tesis, monografías y proyectos de investigación",
      "Normas APA, citación y estructura metodológica",
      "Diapositivas profesionales para defensa",
      "Infografías interactivas y mapas mentales",
      "Asesoría en simulaciones y prototipos tecnológicos",
    ],
    price: "Desde $25 · Material visual | $50+ · Asesoría de proyecto",
  },
] as const;

export const COURSES = [
  {
    icon: "🧠",
    title: "Dominio de Modelos de IA",
    subtitle: "ChatGPT · Gemini · Claude · Imagen · Video · Audio",
    level: "Desde cero a avanzado",
    duration: "5 módulos · 12 horas",
    outcomes: [
      "Prompt engineering profesional aplicado a tu negocio",
      "Creación de imágenes, video y voz con IA generativa",
      "Automatización de tareas repetitivas y reportes",
      "Agentes y asistentes personalizados sin programar",
    ],
    highlight: "Más solicitado",
  },
  {
    icon: "⚡",
    title: "Programación Moderna + IA",
    subtitle: "HTML · CSS · JavaScript · Python · Next.js · Copilots",
    level: "Intermedio",
    duration: "6 módulos · 16 horas",
    outcomes: [
      "Programar asistido por IA (Copilot, Cursor, Claude Code)",
      "Crear tu primera web y API funcional desde cero",
      "Conectar bases de datos y desplegar en producción",
      "Construir bots y automatizaciones reales",
    ],
    highlight: "Construye 3 proyectos reales",
  },
  {
    icon: "🏫",
    title: "IA para Estudiantes",
    subtitle: "Investigación · Redacción · Presentaciones · Datos",
    level: "Bachillerato y Universitario",
    duration: "4 módulos · 8 horas",
    outcomes: [
      "Investigar con IA citando correctamente (APA 7)",
      "Estructurar tesis y monografías sin copiar ni plagiar",
      "Diseñar presentaciones e infografías de impacto",
      "Analizar datos y gráficos para tu proyecto",
    ],
    highlight: "Uso ético y académico",
  },
] as const;

export const ACADEMIC_DELIVERABLES = [
  {
    icon: "📊",
    title: "Diapositivas de defensa",
    description:
      "Presentaciones cinematográficas alineadas a tu tribunal: estructura argumental, animaciones y notas del orador.",
  },
  {
    icon: "🧩",
    title: "Infografías interactivas",
    description:
      "Datos y hallazgos convertidos en piezas visuales navegables, ideales para ferias tecnológicas y exposiciones.",
  },
  {
    icon: "🗺️",
    title: "Mapas mentales",
    description:
      "Estructuras jerárquicas de tu marco teórico o metodología para estudiar y defender sin olvidar nada.",
  },
  {
    icon: "🔬",
    title: "Proyectos científico-tecnológicos",
    description:
      "Prototipos, simulaciones, modelado de datos y documentación completa para ferias y tesis universitarias.",
  },
] as const;

export const PORTFOLIO = [
  {
    title: "Landing Page · Consultora Comercial",
    tag: "Desarrollo Web",
    metric: "+38% de leads en 30 días",
    description:
      "Landing de alta conversión con copywriting directo, formulario inteligente y notificaciones automáticas a WhatsApp.",
    image:
      "https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Sistema de Gestión & Facturación",
    tag: "Sistema a medida",
    metric: "12 horas de trabajo manual ahorradas al mes",
    description:
      "Panel administrativo con clientes, inventario, facturación y reportes automáticos exportables.",
    image:
      "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Identidad Visual · Marca Personal",
    tag: "Diseño & Branding",
    metric: "3x alcance en redes",
    description:
      "Logo, paleta, tipografías y kit de plantillas para Instagram y TikTok con estética coherente.",
    image:
      "https://images.pexels.com/photos/34600/pexels-photo-34600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Contenido Automatizado con IA",
    tag: "IA Generativa",
    metric: "30 publicaciones/mes en piloto automático",
    description:
      "Pipeline de contenido: guiones, flyers, imágenes y textos generados y programados con IA.",
    image:
      "https://images.pexels.com/photos/3888149/pexels-photo-3888149.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Defensa de Tesis · Ingeniería",
    tag: "Proyectos Académicos",
    metric: "Calificación 19/20",
    description:
      "Diapositivas, infografía interactiva y coaching de defensa para presentación universitaria.",
    image:
      "https://images.pexels.com/photos/37085302/pexels-photo-37085302.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Diagnóstico gratuito",
    description:
      "Habla con EBMG Bot 360 o escríbenos por WhatsApp. En 5 minutos definimos qué necesitas y tu presupuesto aproximado.",
  },
  {
    step: "02",
    title: "Propuesta y plan 360°",
    description:
      "Te entregamos alcance, tiempos, entregables y precio fijo. Sin sorpresas ni cobros ocultos.",
  },
  {
    step: "03",
    title: "Producción con IA + criterio humano",
    description:
      "Diseñamos, programamos y automatizamos con revisión humana en cada entrega. Avances cada 48 horas.",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description:
      "Publicamos, capacitamos a tu equipo y quedamos disponibles por WhatsApp para soporte y mejoras.",
  },
] as const;

export const FAQS = [
  {
    q: "¿Cuánto cuesta una página web con EBMG 360 Digital?",
    a: "Las landing pages de alta conversión parten desde $120 USD y los sistemas web personalizados desde $350 USD. El precio depende de funcionalidades, integraciones y volumen de contenido. Pide tu presupuesto gratuito por WhatsApp: respondemos el mismo día.",
  },
  {
    q: "¿En cuánto tiempo tengo mi web o mi sistema funcionando?",
    a: "Landing page: 5 a 7 días. Sitio corporativo: 10 a 15 días. Sistema web a medida: 3 a 6 semanas con avances visibles cada 48 horas.",
  },
  {
    q: "¿Los cursos de IA y programación son en vivo o grabados?",
    a: "Ambos formatos. Sesiones en vivo por videollamada con grabación disponible, acompañamiento por WhatsApp y materiales descargables. Cada curso incluye proyectos prácticos aplicados a tu negocio o carrera.",
  },
  {
    q: "¿Me ayudan con mi tesis o monografía sin que sea plagio?",
    a: "Sí. Trabajamos asesoría, estructura, metodología, redacción asistida con IA bajo uso ético, normalización APA, corrección de estilo y material visual. Tú mantienes la autoría y aprendes a defender tu trabajo.",
  },
  {
    q: "¿Trabajan con clientes fuera de Venezuela?",
    a: "Sí, trabajamos 100% en remoto con clientes de LATAM, EE. UU., España y más. Coordinamos por WhatsApp, videollamada y entregas digitales con pagos por transferencia, Zelle, Binance o Payoneer.",
  },
  {
    q: "¿Qué necesito para empezar hoy?",
    a: "Solo enviar un mensaje por WhatsApp con una idea de lo que necesitas. Puedes usar el Asistente Virtual IA de esta web: te hace 3 preguntas y te entrega el resumen listo para enviar.",
  },
] as const;

export const STATS = [
  { value: "+120", label: "Proyectos entregados" },
  { value: "7 días", label: "Promedio de entrega web" },
  { value: "24/7", label: "Asistente IA y soporte" },
  { value: "360°", label: "Cobertura digital" },
] as const;
