import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ebmg360digital.com";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/#servicios`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#cursos`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#academico`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#portafolio`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
