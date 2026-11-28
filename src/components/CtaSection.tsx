import Image from "next/image";
import { BRAND, CONTACT, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { openAssistant } from "./Header";
import { WhatsAppIcon } from "./icons";
import Faq from "./Faq";
import ContactForm from "./ContactForm";
import { PrimaryButton, SectionHeading, SectionShell } from "./ui";

export default function CtaSection() {
  return (
    <>
      <SectionShell id="faq" className="border-t border-line/60 bg-ink-soft/60">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Todo lo que necesitas saber"
          highlight="antes de empezar"
          description="Si tu duda no está aquí, pregúntale al asistente IA o escríbenos por WhatsApp: respondemos en menos de 1 hora."
        />
        <Faq />
      </SectionShell>

      <SectionShell id="contacto">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
        <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-surface-2/80 via-ink-soft to-deep/15 p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Empecemos hoy"
                title="Solicita tu presupuesto"
                highlight="gratuito en 5 minutos"
                description="Completa el formulario y guardamos tu solicitud en nuestro panel de leads, o tómate el camino rápido: WhatsApp con mensaje ya escrito."
                align="left"
              />
              <div className="mt-8 space-y-3">
                <PrimaryButton href={waLink(getWaScript("general"))} className="w-full sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5" /> Escribir por WhatsApp ahora
                </PrimaryButton>
                <button
                  type="button"
                  onClick={openAssistant}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-electric/40 bg-electric/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-electric/20 sm:w-auto"
                >
                  🤖 Prefiero que el asistente IA me oriente
                </button>
                <ul className="mt-6 space-y-2 text-sm text-muted">
                  <li>📞 WhatsApp directo: {CONTACT.whatsappDisplay}</li>
                  <li>📸 Instagram: {CONTACT.instagramHandle}</li>
                  <li>🎬 TikTok: {CONTACT.tiktokHandle}</li>
                  <li>🕐 Horario: Lun a Sáb · 8:00 am – 9:00 pm (GMT-4)</li>
                </ul>
                <Image
                  src={BRAND.logo}
                  alt="EBMG 360 Digital"
                  width={320}
                  height={90}
                  className="mt-4 w-full max-w-[280px] rounded-lg object-contain opacity-90"
                />
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
