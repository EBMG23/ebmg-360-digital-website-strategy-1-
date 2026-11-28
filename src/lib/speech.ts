/**
 * Tipos y helpers para la Web Speech API (Speech-to-Text) y
 * SpeechSynthesis (Text-to-Speech) del Asistente EBMG Bot 360.
 */

export type SpeechAlternative = { transcript: string; confidence: number };

export type SpeechResult = {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechAlternative;
};

export type SpeechResultList = {
  length: number;
  [index: number]: SpeechResult;
};

export type SpeechEvent = {
  resultIndex: number;
  results: SpeechResultList;
};

export type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechEvent) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
};

type Ctor = new () => SpeechRecognitionLike;

export function getRecognitionCtor(): Ctor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: Ctor;
    webkitSpeechRecognition?: Ctor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function speechSupported() {
  return getRecognitionCtor() !== null;
}

export function speak(text: string, lang = "es-ES") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const clean = text
    .replace(/\*\*/g, "")
    .replace(/[*_#`>]/g, "")
    .replace(/[🚀📲✅🎯🙌🤖👋💰📄🗂️🧠🖼️📊🎤📈🎁⏱️]+/gu, " ")
    .replace(/\s+/g, " ")
    .slice(0, 600);
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = lang;
  utterance.rate = 1.02;
  utterance.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
