import type { Locale } from "./locales";
import type { ServiceId } from "./routes";
import { visibilityCopy } from "./visibility-services";
import editions from "./messages/commissions.json";

export const rock = "modular-artificial-rock-concert-environment";
export const plaster = "plaster-wall-relief";
export const farmasi = "farmasi-boss-trip";
export const bottle = "cosmetic-bottle-display-props";
export const burger = "giant-burger-display-prop";
export const mascot = "astronaut-monkey-mascot";
export const elephant = "ornamental-elephant-sculpture";
export const featuredCases = [rock, plaster, farmasi];
export const propExamples = [bottle, mascot, burger, elephant];
export const workshopRock = ["03", "04"].map(n =>
  `/projects/portfolio/artificial-rock-organic-forms/artificial-rock-organic-forms-${n}.jpeg`
);
export const servicePhotos = {
  "giant-props": "/projects/portfolio/commercial-brand-installations/molds-composite-production-10.jpeg",
  "scenic-fabrication": "/works/modular-artificial-rock-concert-environment/concert-rock-environment-full-stage.jpeg",
  "fiberglass-sculpture": "/projects/portfolio/molds-composite-production/molds-composite-production-08.jpeg"
};

export function commissions(locale: Locale) { return editions[locale]; }

export function serviceInfo(locale: Locale, id: ServiceId) {
  const copy = commissions(locale);
  const fiberglass = visibilityCopy[locale];
  if (id === "fiberglass-sculpture") return {
    title: fiberglass.name, description: fiberglass.desc, alt: copy.glassAlt, sections: fiberglass.copy
  };
  return id === "scenic-fabrication" ? copy.scenic : copy.props;
}

export function caseDetails(locale: Locale, id: string) {
  const c = commissions(locale);
  const entry = id === rock ? c.concert : id === plaster ? c.relief : id === farmasi ? c.event : undefined;
  if (!entry) return;
  return {
    description: entry.intro,
    facts: entry.facts.map(([label, value]) => ({ label, value })),
    details: [entry.detail, entry.review],
  };
}
