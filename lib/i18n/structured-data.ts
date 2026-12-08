import { pageMetadata } from "./seo";
import { pagePath, type Page } from "./routes";
import { dictionary } from "./dictionary";
import { locales, siteOrigin, type Locale } from "./locales";
import { getProject } from "../projects";
export function pageStructuredData(locale: Locale, page: Page) {
  const meta = pageMetadata(locale, page), url = siteOrigin + pagePath(locale, page), t = dictionary(locale);
  const parent = ["project", "archive"].includes(page.kind) ? { kind: "works" as const } : (page.kind === "method" || page.kind === "service") ? { kind: "services" as const } : undefined;
  const crumbs = [{ "@type": "ListItem", position: 1, name: t.nav_home, item: siteOrigin + pagePath(locale, { kind: "home" }) }];
  if (parent) crumbs.push({ "@type": "ListItem", position: 2, name: parent.kind === "works" ? t.nav_works : t.nav_services, item: siteOrigin + pagePath(locale, parent) });
  if (page.kind !== "home") crumbs.push({ "@type": "ListItem", position: crumbs.length + 1, name: String(meta.title).replace(/ \| ARDIÇ$/, ""), item: url });
  const item = { "@type": page.kind === "project" ? "CreativeWork" : (page.kind === "method" || page.kind === "service") ? "Service" : "WebPage", "@id": url + "#content", url, name: String(meta.title).replace(/ \| ARDIÇ$/, ""), description: meta.description, inLanguage: locale, ...(page.kind === "project" ? { image: siteOrigin + getProject(page.id!)!.image, creator: { "@id": siteOrigin + "/#organization" } } : (page.kind === "method" || page.kind === "service") ? { provider: { "@id": siteOrigin + "/#organization" } } : {}) };
  const websiteId = siteOrigin + "/#website";
  const breadcrumbId = url + "#breadcrumb";
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteOrigin + "/",
    name: "ARDIÇ Design & Fabrication",
    alternateName: "ARDIÇ",
    publisher: { "@id": siteOrigin + "/#organization" },
    inLanguage: locales
  };
  return {
    "@context": "https://schema.org",
    "@graph": page.kind === "home"
      ? [website, { ...item, isPartOf: { "@id": websiteId } }]
      : [item, { "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: crumbs }]
  };
}
