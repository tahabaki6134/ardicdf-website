import { workshopRock, servicePhotos } from "@/lib/i18n/commissions";
import { siteOrigin, locales } from "@/lib/i18n/locales";
import { pagePath, type Page } from "@/lib/i18n/routes";
import { galleryImages } from "@/lib/photo-gallery";
import { projects } from "@/lib/projects";
import { concertDetailImages, showcase } from "@/lib/site-showcase";

export const dynamic = "force-static";

function location(path: string) {
  return new URL(path, siteOrigin).href.replaceAll("&", "&amp;");
}

export function GET() {
  // Each language edition shows the same photographs on its own canonical pages.
  const pages: { page: Page; images: string[] }[] = [
    { page: { kind: "gallery" }, images: galleryImages("en").map(image => image.src) },
    ...Object.entries(servicePhotos).map(([id, src]) => ({ page: { kind: "service" as const, id }, images: [src] })),
    ...projects.map(project => ({
      page: { kind: "project" as const, id: project.id },
      images: Array.from(new Set([
        project.image,
        ...(project.gallery || []).map(image => image.src),
        ...(project.id === showcase[0].id ? [...concertDetailImages, ...workshopRock] : [])
      ]))
    }))
  ];
  const entries = locales.flatMap(locale => pages.map(({ page, images }) => {
    const url = location(pagePath(locale, page));
    const items = images.map(src => `<image:image><image:loc>${location(src)}</image:loc></image:image>`).join("");
    return `<url><loc>${url}</loc>${items}</url>`;
  })).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
