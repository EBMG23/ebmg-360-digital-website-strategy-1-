import { PROCESS_STEPS } from "@/lib/site";
import { SectionHeading, SectionShell } from "./ui";

export default function Process() {
  return (
    <SectionShell id="proceso">
      <SectionHeading
        eyebrow="Cómo trabajamos"
        title="De la idea al lanzamiento en"
        highlight="4 pasos"
        description="Un proceso claro para que sepas exactamente qué pasa en cada momento, cuánto cuesta y cuándo lo recibes."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.step}
            className="relative rounded-2xl border border-line bg-gradient-to-b from-surface-2/70 to-ink-soft/60 p-6"
          >
            <span className="font-display text-4xl font-extrabold text-gradient-blue">{step.step}</span>
            <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
