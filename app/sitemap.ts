import type { MetadataRoute } from "next";
import { reliefProjectIds } from "@/lib/i18n/relief-projects";
import { locales, siteOrigin } from "@/lib/i18n/locales";
import { allPages, pageLocales, pagePath, languageAlternates, type Page } from "@/lib/i18n/routes";

function lastModified({ kind, id }: Page) {
  if (kind === "gallery" || kind === "contact") return "2026-12-14";
  if (kind === "service" || kind === "services" || (kind === "method" && id === "glass") ||
      (kind === "industry" && ["events-exhibitions", "museums-themed-attractions", "hospitality-architectural-decor"].includes(id!))) return "2026-12-08";
  if (kind === "home" || kind === "works" || (kind === "project" && reliefProjectIds.some(project => project === id)) ||
      (kind === "method" && id === "foam")) return "2026-12-03";
  if ((kind === "project" && ["astronaut-monkey-mascot", "epoxy-wood-collection"].includes(id!)) ||
      (kind === "method" && id === "epoxy")) return "2026-11-13";
  if (["industries", "industry", "project"].includes(kind)) return "2026-11-04";
  if (["compare", "workshop", "about", "planning"].includes(kind) || (kind === "method" && id === "printing")) return "2026-10-19";
  return "2026-09-22";
}

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => allPages
    .filter(page => page.kind !== "selection" && pageLocales(page).includes(locale))
    .map(page => ({
      url: siteOrigin + pagePath(locale, page),
      lastModified: lastModified(page),
      changeFrequency: "monthly" as const,
      priority: page.kind === "home" ? 1 : page.kind === "method" ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(Object.entries(languageAlternates(page)).map(([key, path]) => [key, siteOrigin + path])) }
    })));
}
