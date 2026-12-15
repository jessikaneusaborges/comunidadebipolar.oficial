import type { MetadataRoute } from "next";
import { books } from "@/lib/books";
import { site } from "@/lib/site";
import { guide } from "@/lib/guide";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["/", "/guia/", "/guia/diario-de-humor/", "/biblioteca/", "/sobre/", "/contato/", "/politica-de-privacidade/", "/termos-de-uso/", "/aviso-de-afiliados/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.6 })),
    ...guide.map((g) => ({ url: `${site.url}/guia/${g.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...books.map((b) => ({ url: `${site.url}/livros/${b.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
