import { ACADEMIC_DELIVERABLES, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { Card, PrimaryButton, SectionHeading, SectionShell } from "./ui";

export default function Academic() {
  return (
    <SectionShell id="academico">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Estudiantes · Bachillerato y Universidad"
            title="Proyectos de investigación y material visual que"
            highlight="impresionan al tribunal"
            description="Te acompañamos en cada etapa: planteamiento del problema, marco teórico, metodología, análisis de datos, redacción con normas APA y la defensa oral. Sin plagio, con aprendizaje real."
            align="left"
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ACADEMIC_DELIVERABLES.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-white/[0.03] p-5">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={waLink(getWaScript("academico"))}>
              <WhatsAppIcon className="h-5 w-5" /> Enviar mi proyecto
            </PrimaryButton>
            <a
              href={waLink(
                "Hola EBMG 360 Digital 👋 Quiero asesoría para mi **defensa oral** (diapositivas + coaching).\n\n• Carrera / grado: (dato)\n• Fecha de la defensa: (fecha)\n• Tema: (resumen)\n• Mi correo o WhatsApp: (dato)",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white/5 px-6 py-3.5 text-sm font-semibold text-silver transition hover:border-electric/60 hover:bg-electric/10 hover:text-white sm:text-base"
            >
              🎤 Necesito mi presentación de defensa
            </a>
          </div>
        </div>

        <Card className="!p-0">
          <div className="border-b border-line/70 px-6 py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-aqua">Entregables</p>
            <h3 className="mt-1 font-display text-lg font-bold text-white">Lo que recibes, punto por punto</h3>
          </div>
          <ul className="divide-y divide-line/60">
            {[
              ["📄", "Documento final en Word/Google Docs con normas APA 7 y citas verificables."],
              ["🗂️", "Bitácora de investigación con fuentes organizadas y bibliografía."],
              ["🧠", "Mapa mental del marco teórico para estudiar y defender sin olvidar nada."],
              ["🖼️", "Diapositivas profesionales (PowerPoint/Canva/Google Slides) con notas del orador."],
              ["📊", "Infografía interactiva de resultados + gráficos de datos listos para exponer."],
              ["🎯", "Guion de defensa de 8–12 minutos y simulación de preguntas del jurado."],
            ].map(([icon, text]) => (
              <li key={text} className="flex items-start gap-4 px-6 py-4">
                <span className="text-xl">{icon}</span>
                <span className="text-sm leading-relaxed text-silver">{text}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-line/70 bg-electric/5 px-6 py-4">
            <p className="text-sm text-muted">
              ⏱️ Entregas parciales cada 48 h · Revisiones ilimitadas dentro del alcance acordado · Confidencialidad total.
            </p>
          </div>
        </Card>
      </div>
    </SectionShell>
  );
}
