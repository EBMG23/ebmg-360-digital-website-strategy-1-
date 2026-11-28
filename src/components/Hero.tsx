import Image from "next/image";
import { BRAND, CONTACT, STATS, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { openAssistant } from "./Header";
import { GhostButton, PrimaryButton } from "./ui";
import { BotIcon, SparkIcon } from "./icons";

export default function Hero() {
  const wa = waLink(getWaScript("general"));

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-deep/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-[520px] w-[520px] rounded-full bg-electric/20 blur-[150px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-aqua">
            <SparkIcon className="h-3.5 w-3.5" />
            Soluciones digitales 360° · Web + IA + Diseño + Formación
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">
            Tu web, tu marca y tu contenido <span className="text-gradient">hechos con IA</span> y listos para{" "}
            <span className="text-gradient-blue">vender.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            <strong className="font-semibold text-silver">{BRAND.name}</strong> diseña, programa y automatiza tu
            crecimiento digital en un solo equipo: desarrollo web, inteligencia artificial, diseño gráfico, formación
            tecnológica y apoyo académico. De la idea al lanzamiento en <strong className="text-aqua">7 días</strong>,
            con atención humana real por WhatsApp.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <PrimaryButton href={wa}>
              <span className="text-lg leading-none">📲</span> Cotizar por WhatsApp
            </PrimaryButton>
            <GhostButton onClick={openAssistant}>
              <BotIcon className="h-5 w-5" /> Hablar con EBMG Bot 360
            </GhostButton>
          </div>

          <p className="mt-4 text-xs text-muted">
            Respuesta en menos de 1 hora · Presupuesto gratuito · Atención 24/7 con asistente IA
          </p>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-line bg-white/[0.03] px-4 py-3">
                <p className="font-display text-xl font-extrabold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-deep/30 via-electric/10 to-transparent blur-2xl" />
          <div className="relative rounded-[1.75rem] border border-line glass p-5 shadow-panel sm:p-7">
            <div className="flex items-center gap-3 border-b border-line/70 pb-4">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-deep to-electric text-white">
                <BotIcon className="h-6 w-6" />
                <span className="absolute inset-0 animate-pulse-ring rounded-xl border border-electric/60" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">EBMG Bot 360</p>
                <p className="text-[11px] text-aqua">En línea · responde al instante</p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <Bubble tone="bot">
                ¡Hola! Soy <strong>EBMG Bot 360</strong>. ¿Qué solución buscas?
              </Bubble>
              <div className="flex flex-wrap gap-2">
                {["Web / Sistemas", "IA / Cursos", "Diseño", "Proyecto Académico"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-electric/30 bg-electric/10 px-3 py-1.5 text-[11px] font-semibold text-silver"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <Bubble tone="bot">
                Perfecto. Te preparo tu propuesta y la envío lista a WhatsApp 📲
              </Bubble>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-ink/70 p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted">Contacto directo</p>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-display text-lg font-bold text-white transition hover:text-aqua"
              >
                {CONTACT.whatsappDisplay}
              </a>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted">
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {CONTACT.instagramHandle}
                </a>
                <a href={CONTACT.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {CONTACT.tiktokHandle}
                </a>
              </div>
            </div>
          </div>

          <Image
            src={BRAND.logo}
            alt="EBMG 360 Digital — logo oficial"
            width={520}
            height={140}
            className="mx-auto mt-6 w-full max-w-md animate-float rounded-xl object-contain opacity-90"
          />
        </div>
      </div>
    </section>
  );
}

function Bubble({ tone, children }: { tone: "bot" | "user"; children: React.ReactNode }) {
  if (tone === "bot") {
    return (
      <p className="max-w-[92%] rounded-2xl rounded-tl-sm border border-line bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-silver">
        {children}
      </p>
    );
  }
  return (
    <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-deep to-electric px-4 py-3 text-sm text-white">
      {children}
    </p>
  );
}
