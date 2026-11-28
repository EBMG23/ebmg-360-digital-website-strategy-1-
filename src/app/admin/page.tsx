import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { desc, sql } from "drizzle-orm";
import { SERVICE_LABELS, waLink, type ServiceKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Panel de leads",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Row = {
  id: number;
  name: string;
  contact: string;
  service: string;
  needs: string;
  source: string;
  channel: string;
  stage: string;
  score: number;
  createdAt: Date;
};

async function loadLeads(): Promise<{ rows: Row[]; totals: { total: number; avgScore: number } | null; error?: string }> {
  try {
    const rows = await db.select().from(leads).orderBy(desc(leads.id)).limit(100);
    const totals = await db
      .select({
        total: sql<number>`count(*)::int`,
        avgScore: sql<number>`coalesce(round(avg(${leads.score}))::int, 0)`,
      })
      .from(leads);
    return { rows, totals: totals[0] ?? null };
  } catch {
    return { rows: [], totals: null, error: "Base de datos no disponible todavía." };
  }
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const params = await searchParams;
  const expected = process.env.ADMIN_PASSCODE ?? "EBMG360";
  const authorized = params.code === expected;

  if (!authorized) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col justify-center px-5 py-24">
        <div className="rounded-2xl border border-line bg-surface/60 p-8">
          <h1 className="font-display text-2xl font-bold text-white">Panel de leads EBMG 360</h1>
          <p className="mt-2 text-sm text-muted">
            Introduce el código de acceso para ver las solicitudes capturadas por el asistente IA y el formulario web.
          </p>
          <form method="get" className="mt-6 space-y-3">
            <input
              name="code"
              type="password"
              required
              placeholder="Código de acceso"
              className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-silver outline-none focus:border-electric/70"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-deep to-electric px-4 py-3 text-sm font-bold text-white shadow-glow"
            >
              Entrar
            </button>
          </form>
          <p className="mt-4 text-xs text-muted">
            Código por defecto: <span className="font-mono text-aqua">EBMG360</span> (cámbialo con la variable de entorno
            <span className="font-mono"> ADMIN_PASSCODE</span>).
          </p>
        </div>
      </div>
    );
  }

  const { rows, totals, error } = await loadLeads();

  return (
    <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white">Panel de leads</h1>
          <p className="mt-1 text-sm text-muted">
            Capturados por EBMG Bot 360, el formulario web y los clics a WhatsApp.
          </p>
        </div>
        <Link href="/" className="rounded-xl border border-line bg-white/5 px-5 py-2.5 text-sm font-semibold text-silver hover:border-electric/60">
          ← Volver al sitio
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Leads totales", value: totals?.total ?? 0 },
          { label: "Puntaje promedio", value: `${totals?.avgScore ?? 0}/100` },
          { label: "Últimos 100 registros", value: rows.length },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-line bg-surface/50 p-6">
            <p className="font-display text-3xl font-extrabold text-gradient-blue">{card.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted">{card.label}</p>
          </div>
        ))}
      </div>

      {error ? (
        <p className="mt-8 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 text-sm text-amber-100">{error}</p>
      ) : null}

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-ink/80 text-aqua">
            <tr>
              <th className="px-4 py-3 font-semibold">#</th>
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Contacto</th>
              <th className="px-4 py-3 font-semibold">Servicio</th>
              <th className="px-4 py-3 font-semibold">Necesidad</th>
              <th className="px-4 py-3 font-semibold">Origen</th>
              <th className="px-4 py-3 font-semibold">Score</th>
              <th className="px-4 py-3 font-semibold">Fecha</th>
              <th className="px-4 py-3 font-semibold">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60 bg-ink/40">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-muted">
                  Aún no hay leads. Abre el asistente IA del sitio y completa una conversación de prueba.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="px-4 py-3 font-mono text-xs text-muted">{row.id}</td>
                  <td className="px-4 py-3 text-silver">{row.name}</td>
                  <td className="px-4 py-3 text-silver">{row.contact}</td>
                  <td className="px-4 py-3 text-xs text-aqua">
                    {SERVICE_LABELS[row.service as ServiceKey] ?? row.service}
                  </td>
                  <td className="max-w-[280px] px-4 py-3 text-xs text-muted">{row.needs || "—"}</td>
                  <td className="px-4 py-3 text-xs text-muted">{row.source} / {row.channel}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full border border-electric/40 bg-electric/10 px-2.5 py-1 text-xs font-bold text-aqua">
                      {row.score}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {new Date(row.createdAt).toLocaleString("es-VE", { dateStyle: "short", timeStyle: "short" })}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={waLink(
                        `Hola ${row.name} 👋 Soy Ezequiel de *EBMG 360 Digital*. Recibí tu solicitud sobre ${
                          SERVICE_LABELS[row.service as ServiceKey] ?? "tu proyecto"
                        } y quiero darte la propuesta con precio y tiempos.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#25D366]/50 bg-[#25D366]/10 px-3 py-1.5 text-xs font-bold text-[#25D366]"
                    >
                      Seguir por WhatsApp
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
