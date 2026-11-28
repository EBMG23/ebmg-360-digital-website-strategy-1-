"use client";

import { useState } from "react";
import { FAQS } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-12 max-w-3xl divide-y divide-line/60 overflow-hidden rounded-2xl border border-line bg-surface/50">
      {FAQS.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-electric/5 sm:px-6"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-bold text-white">{faq.q}</span>
              <span
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border border-electric/40 text-electric transition ${
                  isOpen ? "rotate-45 bg-electric/20" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen ? (
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">{faq.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
