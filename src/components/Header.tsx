"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND, CONTACT, NAV_LINKS, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./icons";

export function openAssistant() {
  window.dispatchEvent(new CustomEvent("ebmg:open-assistant"));
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = waLink(getWaScript("general"));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line/80 bg-ink/90 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src={BRAND.logo}
            alt="EBMG 360 Digital"
            width={190}
            height={54}
            priority
            className="h-11 w-auto rounded-md object-contain sm:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de EBMG 360 Digital"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/5 text-silver transition hover:border-electric/60 hover:text-white sm:flex"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={CONTACT.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok de EBMG 360 Digital"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/5 text-silver transition hover:border-electric/60 hover:text-white sm:flex"
          >
            <TikTokIcon className="h-5 w-5" />
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-deep to-electric px-4 py-2.5 text-xs font-bold text-white shadow-glow transition hover:brightness-110 sm:px-5 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Cotizar ahora</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/5 text-silver lg:hidden"
          >
            <span className="sr-only">Menú</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-ink/95 px-5 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-silver transition hover:bg-electric/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openAssistant();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-electric/50 bg-electric/10 px-5 py-3 text-sm font-bold text-white"
            >
              🤖 Hablar con EBMG Bot 360
            </button>
            <div className="flex gap-3">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-white/5 px-4 py-3 text-xs font-semibold text-silver"
              >
                <InstagramIcon className="h-4 w-4" /> Instagram
              </a>
              <a
                href={CONTACT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-white/5 px-4 py-3 text-xs font-semibold text-silver"
              >
                <TikTokIcon className="h-4 w-4" /> TikTok
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
