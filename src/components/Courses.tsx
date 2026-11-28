import { COURSES, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { CheckIcon, WhatsAppIcon } from "./icons";
import { Card, SectionHeading, SectionShell } from "./ui";

export default function Courses() {
  return (
    <SectionShell id="cursos" className="border-y border-line/60 bg-ink-soft/60">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="relative">
        <SectionHeading
          eyebrow="Academia EBMG · Comunidad de Aprendizaje"
          title="Cursos de Inteligencia Artificial y"
          highlight="Programación Moderna"
          description="Aprende lo que el mercado ya está pagando: dominio de ChatGPT, Gemini, Claude, generación de imagen/video/audio y programación asistida por IA. Clases en vivo, grabaciones y proyectos reales."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {COURSES.map((course) => (
            <Card key={course.title} className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-deep/40 to-electric/20 text-2xl">
                  {course.icon}
                </span>
                <span className="rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-aqua">
                  {course.highlight}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">{course.title}</h3>
              <p className="mt-1 text-xs font-medium text-electric">{course.subtitle}</p>
              <p className="mt-3 text-sm text-muted">
                {course.level} · {course.duration}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-silver">
                    <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-aqua" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={waLink(getWaScript("ia"))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-electric/40 bg-electric/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-electric/20"
              >
                <WhatsAppIcon className="h-4 w-4" /> Inscribirme por WhatsApp
              </a>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-gradient-to-r from-deep/15 via-surface/60 to-electric/10 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl font-bold text-white">
                🎁 Bono de bienvenida: Masterclass gratuita “IA aplicada a tu negocio en 30 minutos”
              </p>
              <p className="mt-1 text-sm text-muted">
                Cupos limitados por semana. Al escribir por WhatsApp indicando “MASTERCLASS” reservas tu lugar sin costo.
              </p>
            </div>
            <a
              href={waLink(
                "Hola EBMG 360 Digital 👋 Quiero reservar mi cupo en la **MASTERCLASS gratuita de IA aplicada a mi negocio** (30 min).\n\n• Mi actividad: (negocio / marca / estudiante)\n• Qué quiero automatizar o aprender: (resumen)\n• Mi correo o WhatsApp: (dato)",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep to-electric px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
            >
              <WhatsAppIcon className="h-4 w-4" /> Reservar mi cupo gratis
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
