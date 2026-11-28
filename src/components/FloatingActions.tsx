"use client";

import { useEffect, useState } from "react";
import { CONTACT, waLink } from "@/lib/site";
import { getWaScript } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setTimeout(() => setTip(true), 3200);
    const hide = window.setTimeout(() => setTip(false), 12000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-5 left-4 z-[60] flex items-end gap-3 sm:bottom-6 sm:left-6">
      {show ? (
        <a
          href={waLink(getWaScript("general"))}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_12px_40px_-12px_rgba(37,211,102,0.9)] transition hover:scale-105"
          aria-label="Escribir por WhatsApp"
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-[#25D366]/70" />
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      ) : null}
      {tip ? (
        <div className="hidden rounded-xl border border-line bg-ink/95 px-4 py-2.5 text-xs text-silver shadow-panel sm:block">
          <span className="font-semibold text-white">¿Hablamos?</span> Respondemos en menos de 1 hora
          <span className="block text-[10px] text-muted">{CONTACT.whatsappDisplay}</span>
        </div>
      ) : null}
    </div>
  );
}
