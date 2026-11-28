"use client";

import { useState } from "react";
import { SERVICE_LABELS, waLink, type ServiceKey } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const OPTIONS: ServiceKey[] = ["web", "ia", "diseno", "academico", "general"];

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    contact: "",
    service: "general" as ServiceKey,
    needs: "",
  });

  const whatsappPreview = waLink(
    `Hola EBMG 360 Digital 👋 Soy *${form.name || "un cliente"}*.\n\n🎯 Servicio: ${
      SERVICE_LABELS[form.service]
    }\n🧾 Necesito: ${form.needs || "(detalle de mi proyecto)"}\n📩 Contacto: ${form.contact || "(el que me indicaron)"}\n\n¿Me dan presupuesto y tiempos?`,
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "web-form", channel: "form" }),
      });
      const data = (await res.json()) as { ok?: boolean };
      setState(data.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-silver outline-none transition placeholder:text-muted/70 focus:border-electric/70 focus:ring-2 focus:ring-electric/25";

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-electric/40 bg-electric/10 p-8 text-center">
        <p className="font-display text-xl font-bold text-white">¡Solicitud registrada! ✅</p>
        <p className="mt-2 text-sm text-muted">
          Ya tenemos tus datos en nuestro panel de leads. Para acelerar la respuesta, envíalo también por WhatsApp:
        </p>
        <a
          href={whatsappPreview}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep to-electric px-6 py-3 text-sm font-bold text-white shadow-glow"
        >
          <WhatsAppIcon className="h-4 w-4" /> Enviar resumen por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted" htmlFor="name">
            Nombre o negocio
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ej: Pizzería Don Antonio"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted" htmlFor="contact">
            Correo o WhatsApp
          </label>
          <input
            id="contact"
            required
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="tucorreo@gmail.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted" htmlFor="service">
          ¿Qué necesitas?
        </label>
        <select
          id="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value as ServiceKey })}
          className={inputClass}
        >
          {OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-ink text-silver">
              {SERVICE_LABELS[option]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted" htmlFor="needs">
          Cuéntanos tu proyecto
        </label>
        <textarea
          id="needs"
          rows={4}
          value={form.needs}
          onChange={(e) => setForm({ ...form, needs: e.target.value })}
          placeholder="Ej: Necesito una landing para mi tienda de ropa con catálogo y botón de WhatsApp. Presupuesto ~$200."
          className={inputClass}
        />
      </div>

      {state === "error" ? (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          No pudimos guardar la solicitud. Escríbenos directo por WhatsApp con el botón de abajo.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep via-electric to-aqua px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
        >
          {state === "loading" ? "Enviando…" : "Solicitar presupuesto gratuito"}
        </button>
        <a
          href={whatsappPreview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-electric/40 bg-electric/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-electric/20"
        >
          <WhatsAppIcon className="h-4 w-4" /> Mejor por WhatsApp
        </a>
      </div>

      <p className="text-center text-[11px] text-muted">
        Respuesta en menos de 1 hora · Tus datos solo se usan para enviarte la propuesta.
      </p>
    </form>
  );
}
