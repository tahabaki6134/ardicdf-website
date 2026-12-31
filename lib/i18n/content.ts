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
import rockBar from "./messages/rock-bar.json";
import { rockBarId, rockBarGroups } from "../rock-bar";
import type { Locale } from "./locales";
export type Copy = { title: string; description: string };
export type ProjectCopy = Copy & {
  details?: string[];
  facts?: { label: string; value: string }[];
  briefChecklist?: string[];
  gallery?: { alt: string; caption: string }[];
  galleryGroups?: { id: string; title: string; start: number; count: number }[];
  note?: string;
};
export type IndustryCopy = Copy & { applications: Copy[]; checklist: string[] };
export type Content = { projects: Record<string, ProjectCopy>; archives: Record<string, { title: string }>; industries: Record<string, IndustryCopy>; concepts: Record<string, Copy>; team: { name: string; initials: string; photo: string | null; role: string }[] };
const content: Record<Locale, Omit<Content, "industries"> & { industries: Record<string, Copy> }> = { tr, en, de, fr, ru, ar };
function rockBarCopy(locale: Locale): ProjectCopy {
  const copy = rockBar[locale];
  return {
    title: copy.title, description: copy.description, note: copy.note,
    briefChecklist: copy.briefChecklist,
    details: rockBarGroups.map(group => copy[group.id].text),
    galleryGroups: rockBarGroups.map(group => ({ ...group, title: copy[group.id].title })),
    gallery: [copy.final, copy.studies].flatMap(group =>
      group.captions.map(caption => ({ caption, alt: `${copy.title} · ${group.title} · ${caption}` }))
    )
  };
}
export function localizedContent(locale: Locale): Content {
  const base = content[locale];
  const projects = { ...base.projects, ...reliefProjectsCopy(locale), [rockBarId]: rockBarCopy(locale), "sculptural-reception-interior": delivery[locale].project };
  const briefs: Record<string, string[]> = checklists[locale];
  const sectorDetails: Record<string, Pick<IndustryCopy, "applications" | "checklist">> = applications[locale];
  return {
    ...base,
    projects: Object.fromEntries(Object.entries(projects).map(([id, project]) => [id, { ...project, briefChecklist: briefs[id] ?? (project as ProjectCopy).briefChecklist }])),
    industries: Object.fromEntries(Object.entries(base.industries).map(([id, copy]) => [id, { ...copy, ...sectorDetails[id] }]))
  };
}
