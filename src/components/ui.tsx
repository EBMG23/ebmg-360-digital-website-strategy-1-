import Link from "next/link";
import type { ReactNode } from "react";

export function SectionShell({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-aqua">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title} {highlight ? <span className="text-gradient-blue">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className={`max-w-2xl text-base leading-relaxed text-muted sm:text-lg ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-surface-2/80 to-ink-soft/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-glow ${className}`}
    >
      {children}
    </div>
  );
}

export function PrimaryButton({
  href,
  children,
  external = true,
  onClick,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  external?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-deep via-electric to-aqua px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] sm:text-base";
  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${className}`}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={`${base} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}

export function GhostButton({
  href,
  children,
  onClick,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white/5 px-6 py-3.5 text-sm font-semibold text-silver transition hover:border-electric/60 hover:bg-electric/10 hover:text-white sm:text-base";
  if (href) {
    return (
      <a href={href} className={`${base} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
