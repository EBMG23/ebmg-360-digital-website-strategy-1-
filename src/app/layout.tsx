import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AssistantWidget from "@/components/AssistantWidget";
import FloatingActions from "@/components/FloatingActions";
import { BRAND, CONTACT } from "@/lib/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ebmg360digital.com"),
  title: {
    default: `${BRAND.name} · Web, IA, Diseño y Formación Digital 360°`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "EBMG 360 Digital: desarrollo web, sistemas a medida, contenido automatizado con Inteligencia Artificial, diseño gráfico, cursos de IA y programación, y apoyo académico para tesis y proyectos. Presupuesto gratis por WhatsApp.",
  keywords: [
    "desarrollo web Venezuela",
    "diseño web profesional",
    "cursos de inteligencia artificial",
    "curso programación con IA",
    "diseño gráfico y branding",
    "apoyo académico tesis monografía",
    "diapositivas de defensa",
    "automatización con ChatGPT",
    "EBMG 360 Digital",
  ],
  authors: [{ name: "Ezequiel Benjamin Medina" }],
  openGraph: {
    title: `${BRAND.name} · ${BRAND.tagline}`,
    description:
      "Tu web, tu marca y tu contenido hechos con IA y listos para vender. Web, IA, diseño, formación y apoyo académico en un solo equipo.",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/images/ebmg-og.jpg", width: 1200, height: 630, alt: BRAND.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND.name,
    description: BRAND.slogan,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-ink text-silver antialiased">
        <Header />
        <main className="relative">{children}</main>
        <Footer />
        <AssistantWidget />
        <FloatingActions />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: BRAND.name,
              description: BRAND.slogan,
              telephone: CONTACT.whatsappDisplay,
              areaServed: "Latinoamérica",
              availableLanguage: ["es"],
              sameAs: [CONTACT.instagramUrl, CONTACT.tiktokUrl],
              makesOffer: [
                "Desarrollo web y sistemas a medida",
                "Contenido automatizado con IA",
                "Diseño gráfico e identidad de marca",
                "Cursos de IA y programación",
                "Apoyo académico e investigación",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
