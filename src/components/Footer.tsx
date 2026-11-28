import Image from "next/image";
import Link from "next/link";
import { BRAND, CONTACT, NAV_LINKS, SERVICES, waLink, type ServiceKey } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/70 bg-ink-soft/80 px-5 pt-16 sm:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image src={BRAND.logo} alt="EBMG 360 Digital" width={260} height={80} className="w-full max-w-[240px] rounded-lg object-contain" />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {BRAND.slogan}
            </p>
            <p className="mt-3 text-xs text-muted/80">{BRAND.tagline}</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Servicios</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.key}>
                  <a
                    href={waLink(getWaScript(service.key as ServiceKey))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition hover:text-aqua"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/#cursos" className="text-sm text-muted transition hover:text-aqua">
                  Cursos de IA y Programación
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Navegación</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-aqua">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="text-sm text-muted transition hover:text-aqua">
                  Panel de leads
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contacto directo</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={waLink(getWaScript("general"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-electric/40 bg-electric/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-electric/20"
                >
                  <WhatsAppIcon className="h-5 w-5 text-aqua" />
                  <span>
                    WhatsApp
                    <span className="block text-xs font-normal text-muted">{CONTACT.whatsappDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-line bg-white/5 px-4 py-3 text-sm font-semibold text-silver transition hover:border-electric/50 hover:text-white"
                >
                  <InstagramIcon className="h-5 w-5 text-electric" />
                  <span>
                    Instagram
                    <span className="block text-xs font-normal text-muted">{CONTACT.instagramHandle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-line bg-white/5 px-4 py-3 text-sm font-semibold text-silver transition hover:border-electric/50 hover:text-white"
                >
                  <TikTokIcon className="h-5 w-5 text-electric" />
                  <span>
                    TikTok
                    <span className="block text-xs font-normal text-muted">{CONTACT.tiktokHandle}</span>
                  </span>
                </a>
              </li>
              <li className="text-xs text-muted">Atención: Lun a Sáb · 8:00 am – 9:00 pm (GMT-4)</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line/60 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted">
            © {BRAND.year} {BRAND.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted">
            Hecho con Next.js, Inteligencia Artificial y criterio humano 🇻🇪
          </p>
        </div>
      </div>
    </footer>
  );
}
