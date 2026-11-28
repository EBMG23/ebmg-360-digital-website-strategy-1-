import Image from "next/image";
import { PORTFOLIO, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { SectionHeading, SectionShell } from "./ui";

export default function Portfolio() {
  return (
    <SectionShell id="portafolio" className="border-y border-line/60 bg-ink-soft/60">
      <SectionHeading
        eyebrow="Portafolio"
        title="Resultados reales, no"
        highlight="promesas bonitas"
        description="Cada proyecto parte de un objetivo de negocio: más clientes, más tiempo libre, más autoridad de marca o mejor nota académica."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO.map((item, index) => (
          <article
            key={item.title}
            className={`group relative overflow-hidden rounded-2xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-glow ${
              index === 0 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div className="relative h-44 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-electric/40 bg-ink/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-aqua backdrop-blur">
                {item.tag}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-electric/10 px-3 py-1.5 text-xs font-bold text-aqua">
                📈 {item.metric}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 text-center">
        <p className="max-w-2xl text-sm text-muted">
          ¿Quieres ver un proyecto parecido al tuyo? Te enviamos ejemplos y una demo por WhatsApp en menos de 1 hora.
        </p>
        <a
          href={waLink(getWaScript("general"))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep to-electric px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
        >
          📲 Pedir ejemplos y presupuesto
        </a>
      </div>
    </SectionShell>
  );
}
