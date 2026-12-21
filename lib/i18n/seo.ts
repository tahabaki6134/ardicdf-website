import type { Metadata } from "next";
import { dictionary } from "./dictionary";
import { localizedContent } from "./content";
import { methodCopy } from "./methods";
import { pagePath, languageAlternates, type Page } from "./routes";
import { internationalOrigin, siteOrigin, type Locale } from "./locales";
import { visibilityCopy } from "./visibility-services";
import { countryPages } from "./country-pages";
import { europeanGuide } from "./europe";
import { getIndustry } from "../industries";
import { getProject } from "../projects";
const graphLocales: Record<Locale, string> = { tr: "tr_TR", en: "en_GB", de: "de_DE", fr: "fr_FR", ru: "ru_RU", ar: "ar_AR" };
export function pageMetadata(locale: Locale, page: Page): Metadata {
  const t = dictionary(locale), content = localizedContent(locale);
  let title: string = (t as Record<string, string>)[`nav_${page.kind}`] || t.hero_title;
  let description = t.hero_intro;
  const introKeys = { home: "hero_intro", gallery: "gallery_intro", services: "methods_intro", compare: "compare_intro", works: "works_intro", workshop: "workshop_intro", about: "about_intro", contact: "contact_intro", privacy: "privacy_body", concepts: "concepts_intro", planning: "planning_intro", industries: "applications_intro", selection: "selection_intro" } as const;
  if (page.kind in introKeys) description = t[introKeys[page.kind as keyof typeof introKeys]];
  const guide = europeanGuide(locale);
  if (page.kind === "home") {
    title = t.hero_seo_title;
    description = guide?.meta ?? t.hero_intro;
  }
  if (page.kind === "planning" && guide) title = guide.title;
  if (page.kind === "contact" && guide) title = t.contact_title;
  if (page.kind === "services") title = t.seo_services_title;
  if (page.kind === "compare") title = t.seo_compare_title;
  if (page.kind === "works") title = t.seo_works_title;
  if (page.kind === "workshop") title = t.seo_workshop_title;
  if (page.kind === "method") { const copy = methodCopy(locale, page.id!); title = copy.title; description = copy.summary; }
  if (page.kind === "service") { const copy = visibilityCopy[locale]; title = copy.name; description = copy.desc; }
  if (page.kind === "project") { const copy = content.projects[page.id!]; title = copy.title; description = copy.description; }
  if (page.kind === "archive") { title = content.archives[page.id!].title; description = title + ". " + t.archive_intro; }
  if (page.kind === "industry") { const copy = content.industries[page.id!]; title = copy.title; description = copy.description; }
  if (page.kind === "country") { const copy = countryPages.find(p => p.locale === locale && p.country === page.id)!; title = copy.title; description = copy.description; }
  if (page.kind === "method" && page.id === "carbon" && locale === "tr") {
    title = "Özel Karbon Fiber Parça Üretimi ve İhracat Hazırlığı";
    description = "Karbon fiber kabuk ve kapaklar için kalıp, yüzey, bağlantı ve sevkiyat planı. Numune ve seri üretim teklifinde hangi ölçüler gerekir?";
  }
  if (page.kind === "method" && page.id === "glass" && locale === "en") {
    title = "GRP Manufacturing & Custom Fiberglass Fabrication in Turkey";
    description = "Custom GRP shells, moulds and sculptural panels made in Istanbul. Compare tooling, finishes and repeat quantities, then send a drawing for a fabrication quote.";
  }
  if (page.kind === "industry" && page.id === "hospitality-architectural-decor" && locale === "en") {
    title = "Architectural Decor for Hotels, Restaurants & Facades";
    description = "From a carved entrance arch to repeat relief panels, see how our Istanbul workshop sets out, samples and packs custom architectural elements for installation.";
  }
  const url = siteOrigin + pagePath(locale, page);
  const projectImage = page.kind === "home" ? getProject("sculptural-reception-interior") : page.kind === "project" ? getProject(page.id!) : undefined;
  const cover = projectImage?.image ?? (page.kind === "industry" ? getIndustry(page.id!)?.image : undefined);
  const image = cover ? { url: siteOrigin + cover, alt: projectImage ? content.projects[projectImage.id].title : title } : { url: `${siteOrigin}/og-image.png`, width: 1200, height: 630, alt: "ARDIÇ Design & Fabrication" };
  const languages = Object.fromEntries(Object.entries(languageAlternates(page)).map(([key, path]) => [key, (key === "tr" ? siteOrigin : internationalOrigin) + path]));
  return { title: `${title} | ARDIÇ`, description, alternates: { canonical: url, languages }, robots: process.env.VERCEL_ENV === "preview" || page.kind === "selection" ? { index: false, follow: page.kind === "selection" } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }, openGraph: { type: "website", title: `${title} | ARDIÇ`, description, url, locale: graphLocales[locale], siteName: "ARDIÇ Design & Fabrication", images: [image] }, twitter: { card: "summary_large_image", title: `${title} | ARDIÇ`, description, images: [image.url] } };
}
