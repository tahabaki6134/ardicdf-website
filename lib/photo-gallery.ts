import { concertDetailImages, showcase } from "./site-showcase";
import { industries } from "./industries";
import { projects } from "./projects";
import { portfolioCategories, getPortfolioImageSrc, conceptCollections } from "./content";
import { localizedContent } from "./i18n/content";
import { dictionary } from "./i18n/dictionary";
import type { Locale } from "./i18n/locales";
import imageAliases from "./gallery-image-aliases.json";
import epoxyAssets from "./epoxy-assets.json";
import collections from "./i18n/messages/collections.json";
import { pagePath } from "./i18n/routes";
import { projectEnquiryPath } from "./i18n/navigation";
import { reliefProjectIds } from "./i18n/relief-projects";
import { rockBarId } from "./rock-bar";

export type GalleryImage = { src: string; title: string; concept: boolean; category?: string; href?: string; enquiryHref?: string };

const subjectsBySource: Record<string, string> = Object.fromEntries(
  Object.entries({
    architecture: [rockBarId, ...reliefProjectIds, "sculptural-reception-interior", "classical-decorative-columns", "decorative-entrance-arch", "historical-thematic-environments", "hospitality-architectural-decor"],
    scenic: ["astronaut-monkey-mascot", showcase[0].id, "ornamental-elephant-sculpture", "artificial-rock-organic-forms", "safari-experiences", "sculptures-characters", "events-exhibitions", "museums-themed-attractions", "film-television"],
    brand: ["farmasi-boss-trip", "cosmetic-bottle-display-props", "giant-burger-display-prop", "commercial-brand-installations", "retail-brand-activations"],
    workshop: ["cnc-manufacturing-processes", "molds-composite-production", "prototypes-display-models"]
  }).flatMap(([subject, sources]) => sources.map(source => [source, subject]))
);

export function galleryFilters(locale: Locale) {
  const t = dictionary(locale);
  return [
    { id: "all", label: t.gallery_all },
    { id: "architecture", label: t.gallery_architecture },
    { id: "scenic", label: t.gallery_scenic },
    { id: "brand", label: t.gallery_brand },
    { id: "workshop", label: t.gallery_workshop },
    { id: "epoxy", label: t.nav_epoxy },
    { id: "concepts", label: t.nav_concepts }
  ];
}

export function epoxyImages(locale: Locale): GalleryImage[] {
  const copy = collections[locale];
  return epoxyAssets.map(image => ({
    src: image.src, title: copy.titles[image.number - 1], category: image.category, concept: false,
    href: pagePath(locale, { kind: "project", id: "epoxy-wood-collection" }),
    enquiryHref: projectEnquiryPath(locale, "epoxy-wood-collection", "epoxy")
  }));
}

// Reuse the published collections, never private uploads or unused assets.
// The same photograph can appear in several projects, but only once here.
export function galleryImages(locale: Locale): GalleryImage[] {
  const content = localizedContent(locale), t = dictionary(locale);
  const images = new Map<string, GalleryImage>();
  function add(src: string, title: string, concept = false, extra: Partial<GalleryImage> = {}) {
    const canonical = (imageAliases as Record<string, string>)[src] || src;
    // A concept reused as an archive cover keeps its explicit concept label.
    if (!images.has(canonical) || concept) images.set(canonical, { ...extra, src: canonical, title, concept });
  }
  for (const project of projects) {
    if (project.id === "epoxy-wood-collection") {
      epoxyImages(locale).forEach(image => add(image.src, image.title, false, { ...image, category: "epoxy" }));
      continue;
    }
    const copy = content.projects[project.id];
    const links = { category: subjectsBySource[project.id], href: pagePath(locale, { kind: "project", id: project.id }), enquiryHref: projectEnquiryPath(locale, project.id) };
    add(project.image, copy.gallery?.[0]?.alt || copy.title, false, links);
    project.gallery?.forEach((image, i) => add(image.src, copy.gallery?.[i]?.alt || copy.title, false, links));
    if (project.id === showcase[0].id) concertDetailImages.forEach(src => add(src, copy.title, false, links));
  }
  for (const category of portfolioCategories.filter(c => c.published !== false)) {
    const title = content.archives[category.slug].title;
    const group = { category: subjectsBySource[category.slug] };
    if (category.coverImage) add(category.coverImage, title, false, group);
    category.coverImages?.forEach(src => add(src.src, title, false, group));
    category.images.forEach(image => add(getPortfolioImageSrc(image), title, false, group));
  }
  industries.forEach(industry => add(industry.image, content.industries[industry.slug].title, false, { category: subjectsBySource[industry.slug] }));
  for (const concept of conceptCollections) {
    const title = `${t.gallery_concept} · ${content.concepts[concept.number].title}`;
    if (concept.image) add(concept.image, title, true, { category: "concepts" });
    concept.galleryImages?.forEach(image => add(image.src, title, true, { category: "concepts" }));
  }
  return Array.from(images.values());
}
