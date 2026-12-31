import type { MetadataRoute } from "next";
import { reliefProjectIds } from "@/lib/i18n/relief-projects";
import { rockBarId } from "@/lib/rock-bar";
import { locales, siteOrigin } from "@/lib/i18n/locales";
import { allPages, pageLocales, pagePath, languageAlternates, type Page } from "@/lib/i18n/routes";

function lastModified({ kind, id }: Page, locale: string) {
  if (kind === "works" || kind === "gallery" || (kind === "project" && id === rockBarId) ||
      (kind === "industry" && id === "hospitality-architectural-decor")) return "2026-12-31";
  if (kind === "contact" ||
      (["tr", "en"].includes(locale) && (["planning", "about", "workshop"].includes(kind) || (kind === "method" && ["glass", "carbon", "wood"].includes(id!)))) ||
      (locale === "en" && ((kind === "industry" && id === "hospitality-architectural-decor") || (kind === "method" && id === "glass"))) ||
      (locale === "tr" && (["home", "workshop", "services"].includes(kind) ||
        (kind === "industry" && id === "hospitality-architectural-decor") ||
        (kind === "project" && ["decorative-entrance-arch", "classical-decorative-columns"].includes(id!)) ||
        (kind === "method" && id === "carbon")))) return "2026-12-21";
  if (["home", "planning", "contact", "industries", "industry"].includes(kind)) return "2026-12-17";
  if (kind === "service" || kind === "services" || (kind === "method" && id === "glass")) return "2026-12-08";
  if ((kind === "project" && reliefProjectIds.some(project => project === id)) ||
      (kind === "method" && id === "foam")) return "2026-12-03";
  if ((kind === "project" && ["astronaut-monkey-mascot", "epoxy-wood-collection"].includes(id!)) ||
      (kind === "method" && id === "epoxy")) return "2026-11-13";
  if (kind === "project") return "2026-11-04";
  if (["compare", "workshop", "about"].includes(kind) || (kind === "method" && id === "printing")) return "2026-10-19";
  return "2026-09-22";
}

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => allPages
    .filter(page => page.kind !== "selection" && pageLocales(page).includes(locale))
    .map(page => ({
      url: siteOrigin + pagePath(locale, page),
      lastModified: lastModified(page, locale),
      changeFrequency: "monthly" as const,
      priority: page.kind === "home" ? 1 : page.kind === "method" ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(Object.entries(languageAlternates(page)).map(([key, path]) => [key, siteOrigin + path])) }
    })));
}
