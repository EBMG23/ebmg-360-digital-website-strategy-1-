import { getTestimonials } from "@/lib/testimonials";
import { SectionHeading, SectionShell } from "./ui";

export default async function Testimonials() {
  const items = await getTestimonials();

  return (
    <SectionShell id="testimonios" className="border-t border-line/60 bg-ink-soft/60">
      <SectionHeading
        eyebrow="Testimonios"
        title="Clientes que ya"
        highlight="están creciendo con nosotros"
        description="Emprendedores, marcas personales y estudiantes que pasaron de la idea al resultado."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <figure
            key={item.id}
            className="relative flex h-full flex-col rounded-2xl border border-line bg-gradient-to-b from-surface-2/80 to-ink-soft/70 p-6 transition hover:border-electric/50"
          >
            <div className="flex items-center justify-between">
              <div className="text-lg text-aqua" aria-label={`${item.rating} de 5 estrellas`}>
                {"★".repeat(Math.max(1, Math.min(5, item.rating)))}
                <span className="text-muted">{"★".repeat(5 - Math.max(1, Math.min(5, item.rating)))}</span>
              </div>
              <span className="rounded-full border border-electric/30 bg-electric/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-aqua">
                {item.service}
              </span>
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver">“{item.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-line/60 pt-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-deep to-electric font-display text-sm font-bold text-white">
                {item.name.slice(0, 1)}
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
}
