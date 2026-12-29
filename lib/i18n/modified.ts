import { reliefProjectIds } from "./relief-projects";
import type { Page } from "./routes";

export function lastModified({ kind, id }: Page, locale: string) {
  if (["home", "works", "services", "service", "workshop", "contact", "industries"].includes(kind) ||
      (kind === "industry" && ["events-exhibitions", "museums-themed-attractions", "retail-brand-activations", "hospitality-architectural-decor"].includes(id!)) ||
      (kind === "project" && ["modular-artificial-rock-concert-environment", "farmasi-boss-trip", "plaster-wall-relief", "cosmetic-bottle-display-props", "astronaut-monkey-mascot", "giant-burger-display-prop", "ornamental-elephant-sculpture"].includes(id!)) ||
      (kind === "method" && ["printing", "cnc", "glass", "wood"].includes(id!))) return "2026-12-29";
  if ((["tr", "en"].includes(locale) && (kind === "about" || (kind === "method" && ["carbon", "wood"].includes(id!)))) ||
      (locale === "tr" && kind === "project" && ["decorative-entrance-arch", "classical-decorative-columns"].includes(id!))) return "2026-12-21";
  if (kind === "planning" && ["tr", "en"].includes(locale)) return "2026-12-21";
  if (kind === "industry" || kind === "planning") return "2026-12-17";
  if (kind === "gallery") return "2026-12-29";
  if ((kind === "project" && reliefProjectIds.some(project => project === id)) ||
      (kind === "method" && id === "foam")) return "2026-12-03";
  if ((kind === "project" && ["astronaut-monkey-mascot", "epoxy-wood-collection"].includes(id!)) ||
      (kind === "method" && id === "epoxy")) return "2026-11-13";
  if (kind === "project") return "2026-11-04";
  if (["compare", "about"].includes(kind)) return "2026-10-19";
  return "2026-09-22";
}
