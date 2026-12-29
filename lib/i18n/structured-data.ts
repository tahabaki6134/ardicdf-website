import { servicePhotos } from "./commissions";
import type { ServiceId } from "./routes";
import { pageMetadata } from "./seo";
import { pagePath, type Page } from "./routes";
import { dictionary } from "./dictionary";
import { domestic, locales, siteOrigin, type Locale } from "./locales";
import { getIndustry } from "../industries";
import { getProject } from "../projects";
export function pageStructuredData(locale: Locale, page: Page) {
  const meta = pageMetadata(locale, page), url = siteOrigin + pagePath(locale, page), t = dictionary(locale);
  const parent = page.kind === "industry" ? { kind: "industries" as const } : ["project", "archive"].includes(page.kind) ? { kind: "works" as const } : (page.kind === "method" || page.kind === "service") ? { kind: "services" as const } : undefined;
  const crumbs = [{ "@type": "ListItem", position: 1, name: t.nav_home, item: siteOrigin + pagePath(locale, { kind: "home" }) }];
  if (parent) crumbs.push({ "@type": "ListItem", position: 2, name: t[`nav_${parent.kind}`], item: siteOrigin + pagePath(locale, parent) });
  if (page.kind !== "home") crumbs.push({ "@type": "ListItem", position: crumbs.length + 1, name: String(meta.title).replace(/ \| ARDIÇ$/, ""), item: url });
  const industry = page.kind === "industry" ? getIndustry(page.id!) : undefined;
  const isService = page.kind === "method" || page.kind === "service" || !!industry;
  const org = { "@id": siteOrigin + "/#organization" };
  const name = String(meta.title).replace(/ \| ARDIÇ$/, "");
  const item = {
    "@type": page.kind === "project" ? "CreativeWork" : isService ? "Service" : "WebPage",
    "@id": url + "#content", url, name, description: meta.description,
    ...(!isService && { inLanguage: locale }),
    ...(page.kind === "project" && { image: siteOrigin + getProject(page.id!)!.image, creator: org }),
    ...(isService && { provider: org, serviceType: name, areaServed: ["Europe", "United Kingdom", "Türkiye"] }),
    ...(page.kind === "service" && { image: siteOrigin + servicePhotos[page.id as ServiceId] }),
    ...(industry && { image: siteOrigin + industry.image })
  };
  const websiteId = siteOrigin + "/#website";
  const breadcrumbId = url + "#breadcrumb";
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteOrigin + "/",
    name: "ARDIÇ Design & Fabrication",
    alternateName: "ARDIÇ",
    publisher: { "@id": siteOrigin + "/#organization" },
    inLanguage: domestic ? ["tr"] : locales
  };
  return {
    "@context": "https://schema.org",
    "@graph": page.kind === "home"
      ? [website, { ...item, isPartOf: { "@id": websiteId } }]
      : [item, { "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: crumbs }]
  };
}
