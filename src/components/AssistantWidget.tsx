"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, CONTACT, waLink } from "@/lib/site";
import { buildLeadSummaryMessage } from "@/lib/whatsapp";
import { speak, speechSupported, stopSpeaking, type SpeechRecognitionLike } from "@/lib/speech";
import { BotIcon, MicIcon, WhatsAppIcon } from "./icons";

type Stage = "greeting" | "interest" | "name" | "contact" | "needs" | "recommend" | "handoff" | "free";
type LeadDraft = { name?: string; contact?: string; service?: string; needs?: string };
type Turn = { role: "user" | "assistant"; content: string };

const INTRO = `¡Hola! 👋 Soy **EBMG Bot 360**, el asistente inteligente de *${BRAND.name}*.

Ayudo a negocios, marcas personales y estudiantes a lanzar su solución digital en días, no meses. Para recomendarte exactamente lo que necesitas (y el precio justo), dime qué buscas:

1️⃣ **Web / Sistemas** — landing, sitio corporativo o sistema a medida.
2️⃣ **IA / Cursos** — contenido automatizado con IA o formación en IA y programación.
3️⃣ **Diseño** — identidad visual, flyers y marca omnicanal.
4️⃣ **Proyecto Académico** — tesis, monografías, diapositivas, infografías.

Responde con el número, la palabra, o cuéntame directamente tu caso 👇`;

const CHIPS: { label: string; value: string }[] = [
  { label: "🌐 Web / Sistemas", value: "Necesito una página web o un sistema para mi negocio" },
  { label: "🤖 IA / Cursos", value: "Me interesan los cursos de inteligencia artificial y programación" },
  { label: "🎨 Diseño", value: "Quiero diseño gráfico e identidad visual para mi marca" },
  { label: "🎓 Proyecto Académico", value: "Soy estudiante y necesito apoyo con mi proyecto académico" },
  { label: "💰 Presupuesto general", value: "Quiero un presupuesto general de una solución digital" },
];

const STEP_LABELS: Record<Stage, string> = {
  greeting: "Diagnóstico",
  interest: "Diagnóstico",
  name: "Paso 1 de 4 · Tu nombre",
  contact: "Paso 2 de 4 · Tu contacto",
  needs: "Paso 3 de 4 · Tu necesidad",
  recommend: "Paso 4 de 4 · Propuesta",
  handoff: "Listo para WhatsApp",
  free: "Conversación libre",
};

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<Stage>("greeting");
  const [lead, setLead] = useState<LeadDraft>({});
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOut, setVoiceOut] = useState(false);
  const [ready, setReady] = useState(false);
  const [waUrl, setWaUrl] = useState<string | undefined>();
  const [notice, setNotice] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState("");

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const canListen = speechSupported();

  useEffect(() => {
    setSessionId(
      typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `s-${Date.now()}`,
    );
    try {
      const saved = window.localStorage.getItem("ebmg-lead");
      if (saved) setLead(JSON.parse(saved) as LeadDraft);
    } catch {
      /* ignore */
    }
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("ebmg:open-assistant", handler);
    return () => window.removeEventListener("ebmg:open-assistant", handler);
  }, []);

  useEffect(() => {
    if (open && turns.length === 0) {
      setTurns([{ role: "assistant", content: INTRO }]);
    }
  }, [open, turns.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [turns, loading]);

  const send = useCallback(
    async (raw: string) => {
      const message = raw.trim();
      if (!message || loading) return;
      setInput("");
      setListening(false);
      setTurns((prev) => [...prev, { role: "user", content: message }]);
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, stage, lead, message, history: turns.slice(-12), source: "assistant" }),
        });
        const data = (await res.json()) as {
          reply?: string;
          stage?: Stage;
          lead?: LeadDraft;
          readyForWhatsApp?: boolean;
          whatsappUrl?: string;
          error?: string;
        };

        const reply = data.reply ?? "Tenemos inconvenientes técnicos. Escríbenos directo a WhatsApp para no perderte 🙏";
        setTurns((prev) => [...prev, { role: "assistant", content: reply }]);
        if (data.stage) setStage(data.stage);
        if (data.lead) {
          setLead(data.lead);
          try {
            window.localStorage.setItem("ebmg-lead", JSON.stringify(data.lead));
          } catch {
            /* ignore */
          }
        }
        setReady(Boolean(data.readyForWhatsApp));
        setWaUrl(data.whatsappUrl);
        if (voiceOut) speak(reply);
      } catch {
        setTurns((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Hubo un error de conexión 😔 Pero no te perdemos: toca el botón verde y sigue la conversación directo por WhatsApp.",
          },
        ]);
        setReady(true);
        setWaUrl(waLink(buildLeadSummaryMessage({ name: lead.name ?? "", contact: lead.contact ?? "", service: "general", needs: message })));
      } finally {
        setLoading(false);
      }
    },
    [lead, loading, sessionId, stage, turns, voiceOut],
  );

  const startListening = useCallback(() => {
    const Ctor = (window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
    if (!Ctor) return;
    stopSpeaking();
    const recognition = new Ctor();
    recognition.lang = "es-VE";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setNotice("Escuchando… habla ahora (máx. 15 s).");
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
      const final = Array.from({ length: event.results.length }, (_, i) => event.results[i]).some(
        (r, i) => i >= event.resultIndex && r.isFinal,
      );
      if (final && transcript.trim().length > 2) {
        void send(transcript);
      }
    };

    recognition.onerror = (event) => {
      setListening(false);
      setNotice(
        event.error === "not-allowed"
          ? "Necesitamos permiso de micrófono. Puedes escribir tu respuesta también."
          : "No pude escucharte. Intenta de nuevo o escribe tu mensaje.",
      );
    };

    recognition.onend = () => {
      setListening(false);
      setNotice(null);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setNotice("El navegador bloqueó el micrófono. Escribe tu mensaje por favor.");
    }
  }, [send]);

  function stopListening() {
    recognitionRef.current?.stop();
    setListening(false);
    setNotice(null);
  }

  function toggleVoiceOut() {
    if (voiceOut) {
      stopSpeaking();
      setVoiceOut(false);
    } else {
      setVoiceOut(true);
      const last = [...turns].reverse().find((t) => t.role === "assistant");
      if (last) speak(last.content);
    }
  }

  const progress = stage === "handoff" ? 100 : stage === "greeting" || stage === "interest" ? 12 : stage === "name" ? 35 : stage === "contact" ? 58 : stage === "needs" ? 78 : 90;

  return (
    <>
      {/* Botón flotante */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {open ? null : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-deep via-electric to-aqua px-5 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
          >
            <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-electric/70" />
            <BotIcon className="h-6 w-6" />
            <span className="hidden sm:inline">Asistente IA · EBMG Bot 360</span>
            <span className="sm:hidden">Asistente IA</span>
          </button>
        )}
      </div>

      {/* Panel del asistente */}
      {open ? (
        <div className="fixed inset-x-3 bottom-3 z-[70] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[420px]">
          <div className="flex h-[min(78vh,620px)] flex-col overflow-hidden rounded-2xl border border-line bg-ink/95 shadow-panel backdrop-blur-xl">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-deep/30 to-electric/10 px-4 py-3">
              <span className="relative flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-deep to-electric text-white">
                <BotIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-white">EBMG Bot 360 · {BRAND.short}</p>
                <p className="truncate text-[11px] text-aqua">
                  {listening ? "🎙️ Escuchándote…" : loading ? "Escribiendo…" : `En línea · ${STEP_LABELS[stage]}`}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleVoiceOut}
                title="Respuestas por voz (Text-to-Speech)"
                className={`h-9 w-9 rounded-lg border text-sm transition ${
                  voiceOut
                    ? "border-electric/60 bg-electric/20 text-white"
                    : "border-line bg-white/5 text-muted hover:text-white"
                }`}
              >
                🔊
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setOpen(false);
                }}
                aria-label="Cerrar asistente"
                className="h-9 w-9 rounded-lg border border-line bg-white/5 text-muted transition hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Barra de progreso del lead */}
            <div className="h-1 w-full bg-line/60">
              <div
                className="h-full bg-gradient-to-r from-deep via-electric to-aqua transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Mensajes */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {turns.map((turn, index) => (
                <div key={index} className={`flex ${turn.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                      turn.role === "user"
                        ? "rounded-br-sm bg-gradient-to-r from-deep to-electric text-white"
                        : "rounded-tl-sm border border-line bg-white/[0.04] text-silver"
                    }`}
                  >
                    {turn.content.replace(/\*\*/g, "")}
                  </p>
                </div>
              ))}
              {loading ? (
                <div className="flex justify-start">
                  <p className="rounded-2xl rounded-tl-sm border border-line bg-white/[0.04] px-4 py-3 text-[13px] text-muted">
                    EBMG Bot 360 está escribiendo
                    <span className="ml-1 inline-flex gap-1">
                      <span className="animate-blink">.</span>
                      <span className="animate-blink [animation-delay:200ms]">.</span>
                      <span className="animate-blink [animation-delay:400ms]">.</span>
                    </span>
                  </p>
                </div>
              ) : null}

              {ready ? (
                <div className="rounded-xl border border-electric/50 bg-electric/10 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-aqua">Resumen listo</p>
                  <p className="mt-1 text-[13px] text-silver">
                    {lead.name ? `Solicitud de ${lead.name}` : "Tu solicitud"} · {lead.contact || "contacto pendiente"}
                  </p>
                  <a
                    href={waUrl ?? waLink(buildLeadSummaryMessage({ name: lead.name ?? "", contact: lead.contact ?? "", service: "general", needs: lead.needs ?? "" }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="h-5 w-5" /> Enviar resumen por WhatsApp
                  </a>
                  <p className="mt-2 text-center text-[10px] text-muted">
                    Se abre el chat de {CONTACT.whatsappDisplay} con el mensaje ya escrito.
                  </p>
                </div>
              ) : null}
            </div>

            {/* Chips de acceso rápido */}
            {turns.length <= 1 ? (
              <div className="flex flex-wrap gap-2 border-t border-line/60 px-4 py-3">
                {CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => void send(chip.value)}
                    className="rounded-full border border-electric/30 bg-electric/10 px-3 py-1.5 text-[11px] font-semibold text-silver transition hover:bg-electric/20 hover:text-white"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Entrada de texto + voz */}
            <div className="border-t border-line bg-ink-soft/80 px-3 py-3">
              {notice ? <p className="mb-2 text-center text-[11px] text-aqua">{notice}</p> : null}
              <div className="flex items-end gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  rows={2}
                  placeholder={listening ? "Escuchando…" : "Escribe o habla con el asistente…"}
                  className="max-h-28 flex-1 resize-none rounded-xl border border-line bg-ink/70 px-3 py-2.5 text-[13px] text-silver outline-none transition placeholder:text-muted/70 focus:border-electric/70"
                />
                {canListen ? (
                  <button
                    type="button"
                    onClick={listening ? stopListening : startListening}
                    aria-label={listening ? "Detener voz" : "Hablar con el asistente"}
                    className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl border transition ${
                      listening
                        ? "border-red-400/70 bg-red-500/20 text-red-200"
                        : "border-line bg-white/5 text-silver hover:border-electric/60 hover:text-white"
                    }`}
                  >
                    <MicIcon className="h-5 w-5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => void send(input)}
                  disabled={loading || !input.trim()}
                  aria-label="Enviar mensaje"
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-r from-deep to-electric text-white transition hover:brightness-110 disabled:opacity-40"
                >
                  ➤
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-muted">
                Voz por Web Speech API (Speech-to-Text) · Respuestas por Text-to-Speech ·{" "}
                <a href={waLink(buildLeadSummaryMessage({ name: lead.name ?? "", contact: lead.contact ?? "", service: "general", needs: lead.needs ?? "" }))} target="_blank" rel="noopener noreferrer" className="text-aqua underline">
                  ir a WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
