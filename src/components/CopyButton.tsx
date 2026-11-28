"use client";

import { useState } from "react";

export function CopyButton({
  text,
  label = "Copiar mensaje",
  copiedLabel = "¡Copiado! ✅",
  className = "",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2 rounded-lg border border-line bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-silver transition hover:border-electric/60 hover:bg-electric/10 hover:text-white ${className}`}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
