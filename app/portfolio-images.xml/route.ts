import { siteOrigin, locales } from "@/lib/i18n/locales";
import { pagePath } from "@/lib/i18n/routes";
import { reliefProjectIds } from "@/lib/i18n/relief-projects";
import { getProject } from "@/lib/projects";

export const dynamic = "force-static";

export function GET() {
  // All URLs are built from the fixed project catalogue and locale slugs.
  const entries = locales.flatMap(locale => reliefProjectIds.map(id => {
    const url = siteOrigin + pagePath(locale, { kind: "project", id });
    const images = getProject(id)!.gallery!.map(({ src }) => `<image:image><image:loc>${siteOrigin}${src}</image:loc></image:image>`).join("");
    return `<url><loc>${url}</loc>${images}</url>`;
  })).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
}
