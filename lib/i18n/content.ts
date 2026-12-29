import { commissions, caseDetails, rock } from "./commissions";
import tr from "./messages/content-tr.json";
import en from "./messages/content-en.json";
import de from "./messages/content-de.json";
import fr from "./messages/content-fr.json";
import ru from "./messages/content-ru.json";
import ar from "./messages/content-ar.json";
import delivery from "./messages/delivery.json";
import checklists from "./messages/project-checklists.json";
import applications from "./messages/applications.json";
import { reliefProjectsCopy } from "./relief-projects";
import type { Locale } from "./locales";
export type Copy = { title: string; description: string };
export type ProjectCopy = Copy & { details?: string[]; facts?: { label: string; value: string }[]; briefChecklist?: string[]; gallery?: { alt: string; caption: string }[]; note?: string };
export type IndustryCopy = Copy & { applications: Copy[]; checklist: string[] };
export type Content = { projects: Record<string, ProjectCopy>; archives: Record<string, { title: string }>; industries: Record<string, IndustryCopy>; concepts: Record<string, Copy>; team: { name: string; initials: string; photo: string | null; role: string }[] };
const content: Record<Locale, Omit<Content, "industries"> & { industries: Record<string, Copy> }> = { tr, en, de, fr, ru, ar };
export function localizedContent(locale: Locale): Content {
  const base = content[locale];
  const edition = commissions(locale);
  const sectors = { ...base.industries, "events-exhibitions": edition.events, "museums-themed-attractions": edition.themed };
  const projects = { ...base.projects, ...reliefProjectsCopy(locale), "sculptural-reception-interior": delivery[locale].project };
  const briefs: Record<string, string[]> = checklists[locale];
  const sectorDetails: Record<string, Pick<IndustryCopy, "applications" | "checklist">> = applications[locale];
  return {
    ...base,
    projects: Object.fromEntries(Object.entries(projects).map(([id, project]) => [id, { ...project, ...caseDetails(locale, id),
      ...(locale === "en" && id === rock && {title: "Modular Artificial Rock Concert Environment"}),
      briefChecklist: briefs[id] ?? (project as ProjectCopy).briefChecklist }])),
    industries: Object.fromEntries(Object.entries(sectors).map(([id, copy]) => [id, { ...copy, ...sectorDetails[id] }]))
  };
}
