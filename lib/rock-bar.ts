export const rockBarId = "rock-textured-bar-counter";

const installation = [
  "final-front", "final-countertop", "final-left", "final-right", "final-light-left", "final-light-right"
];
const studies = [
  "study-01-sand", "study-02-light-sand", "study-03-golden-sand", "study-04-honey",
  "study-05-gold", "study-06-bronze", "study-07-ochre", "study-08-patina"
];

// The first photograph supplies the portfolio card and link preview.
// On the project page, visitors can compare finishes before viewing the installation.
export const rockBarGallery = [...installation, ...studies].map((name, index) => ({
  src: `/works/${rockBarId}/${name}.webp`,
  width: 1536,
  height: index < installation.length ? 1152 : 864
}));
export const rockBarGroups = [
  { id: "studies", start: installation.length, count: studies.length },
  { id: "final", start: 0, count: installation.length }
] as const;
