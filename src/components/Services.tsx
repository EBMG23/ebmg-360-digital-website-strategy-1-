import { SERVICES, waLink, type ServiceKey } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { openAssistant } from "./Header";
import { CheckIcon, WhatsAppIcon } from "./icons";
import { Card, GhostButton, SectionHeading, SectionShell } from "./ui";

export default function Services() {
  return (
    <SectionShell id="servicios">
      <SectionHeading
        eyebrow="Servicios 360°"
        title="Un solo equipo para"
        highlight="todo tu ecosistema digital"
        description="Elegimos la palanca que más dinero o resultados te genera, la construimos y la conectamos con el resto. Nada de piezas sueltas."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {SERVICES.map((service) => {
          const wa = waLink(getWaScript(service.key as ServiceKey));
          return (
            <Card key={service.key} className="flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-deep/40 to-electric/20 text-2xl">
                    {service.icon}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-aqua">{service.kicker}</p>
                    <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 font-display text-base font-semibold text-gradient">{service.headline}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>

              <ul className="mt-5 space-y-2.5">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-silver">
                    <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-electric" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-1 items-end gap-3 pt-2">
                <p className="flex-1 text-xs font-semibold uppercase tracking-wider text-aqua">{service.price}</p>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep to-electric px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Pedir este servicio
                </a>
                <GhostButton onClick={openAssistant} className="flex-1 !py-3 !text-sm">
                  🤖 Calificar mi caso
                </GhostButton>
              </div>
            </Card>
          );
        })}
      </div>
    </SectionShell>
  );
}
