import type { MetadataRoute } from "next";
import { navigation, services, siteUrl } from "./site-content";
export default function sitemap():MetadataRoute.Sitemap {
  return ["/", ...navigation.map(([path])=>path), ...services.map(s=>"/hizmetler/"+s.slug)].map(path=>({url:siteUrl+(path==="/"?"":path)}));
}
