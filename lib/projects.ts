import epoxyAssets from "./epoxy-assets.json";
import { rockBarGallery, rockBarId } from "./rock-bar";

export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  gallery?: { src: string; width: number; height: number }[];
  alt: string;
  description: string;
  details: string[];
  facts?: { label: string; value: string }[];
  briefChecklist: string[];
  industries: string[];
  services: { label: string; href: string }[];
};

// These entries use existing portfolio photographs and supplied project visuals. Do not add dimensions,
// client names, materials or delivery claims without a verified project record.
export const projects: Project[] = [
  {
    id: rockBarId,
    title: "Rock-Textured Bar Counter",
    category: "Architectural decor",
    image: rockBarGallery[0].src,
    gallery: rockBarGallery,
    alt: "Illuminated anthracite bar with a sculpted rock relief on a terrace",
    description: "A terrace bar with a textured front and lighting beneath the counter.",
    details: ["Colour and tone studies on the same relief.", "The finished anthracite bar photographed at night."],
    briefChecklist: ["Dimensions and visible sides", "Finish and lighting references", "Site photographs, location and delivery date"],
    industries: ["hospitality-architectural-decor"],
    services: [{ label: "Custom fabrication", href: "/fabrication" }]
  },
  {
    id: "plaster-wall-relief",
    title: "Sculptural plaster wall relief",
    category: "Architectural decor",
    image: "/works/plaster-wall-relief/sculpted-plaster-wall-relief.webp",
    gallery: [
      { src: "/works/plaster-wall-relief/sculpted-plaster-wall-relief.webp", width: 1536, height: 864 },
      { src: "/works/plaster-wall-relief/plaster-relief-interior-view.webp", width: 1536, height: 864 }
    ],
    alt: "Sculpted face in profile and flowing wave textures on the plaster wall",
    description: "Custom plaster wall relief with a sculpted face and wave textures.",
    details: ["A three-dimensional face and a wave pattern form a continuous interior composition."],
    briefChecklist: ["Wall dimensions and material", "Relief artwork and finish", "Lighting and installation location"],
    industries: ["hospitality-architectural-decor"],
    services: [{ label: "Integrated project fabrication", href: "/fabrication" }]
  },
  {
    id: "xps-topographic-relief",
    title: "XPS topographic map relief panel",
    category: "Architectural decor",
    image: "/works/xps-topographic-relief/xps-topographic-relief-panel.webp",
    gallery: [
      { src: "/works/xps-topographic-relief/xps-topographic-relief-panel.webp", width: 1536, height: 864 },
      { src: "/works/xps-topographic-relief/xps-map-relief-oblique-view.webp", width: 1536, height: 864 }
    ],
    alt: "XPS relief map panel with Aurdalsstua lettering and raised terrain",
    description: "A custom XPS topographic relief for Aurdalsstua in Norway.",
    details: ["The panel combines raised topography, buildings, trees and lettering."],
    briefChecklist: ["Map data and panel dimensions", "Fine details and finish", "Mounting surface and delivery location"],
    industries: ["hospitality-architectural-decor"],
    services: [{ label: "EPS and XPS foam fabrication", href: "/manufacturing/eps-xps-foam" }]
  },
  {
    id: "astronaut-monkey-mascot",
    title: "Astronaut monkey mascot",
    category: "Sculpture & characters",
    image: "/works/astronaut-monkey-mascot/finished.webp",
    gallery: [
      { src: "/works/astronaut-monkey-mascot/finished.webp", width: 864, height: 1536 },
      { src: "/works/astronaut-monkey-mascot/in-production.webp", width: 1152, height: 1536 }
    ],
    alt: "Finished astronaut monkey sculpture with painted suit and fur details",
    description: "A sculptural astronaut monkey character, from surface preparation to the finished painted suit and fur details.",
    details: ["Workshop photographs show the character before and after finishing.", "Short videos document the suit, backpack and tail."],
    briefChecklist: ["Character artwork, dimensions and quantity", "Display location, visitor interaction and mounting", "Finish, destination and schedule"],
    industries: ["museums-themed-attractions", "retail-brand-activations", "events-exhibitions"],
    services: [{ label: "Custom character fabrication", href: "/fabrication" }]
  },
  {
    id: "epoxy-wood-collection",
    title: "Epoxy & wood collection",
    category: "Epoxy & wood",
    image: "/works/epoxy-wood-collection/epoxy-27.webp",
    gallery: epoxyAssets,
    alt: "Illuminated horizontal panel combining wood and epoxy resin",
    description: "Clocks, lighting, serving pieces, decorative objects and clear resin casting.",
    details: ["Wood grain and resin colour form the collection's varied compositions.", "Workshop photographs show illuminated pieces and transparent encapsulation alongside everyday decorative objects."],
    briefChecklist: ["Reference, dimensions and quantity", "Colour, wood composition and lighting", "Intended use, destination and schedule"],
    industries: ["hospitality-architectural-decor", "prototypes-display-models"],
    services: [{ label: "Epoxy resin casting", href: "/manufacturing/epoxy-resin-casting" }]
  },
  {
    id: "sculptural-reception-interior",
    title: "Sculptural reception & wall elements",
    category: "Integrated interior fabrication",
    image: "/works/sculptural-reception-interior/reception.webp",
    gallery: [
      { src: "/works/sculptural-reception-interior/reception.webp", width: 1670, height: 941 },
      { src: "/works/sculptural-reception-interior/wall-wide.webp", width: 1672, height: 941 },
      { src: "/works/sculptural-reception-interior/wall-detail.webp", width: 1651, height: 953 }
    ],
    alt: "Blue sculptural reception counter and silver-grey wall elements",
    description: "A flowing blue reception counter paired with silver-grey sculptural wall elements.",
    details: ["A coordinated interior composition shown through an overall view and surface details.", "Project photographs retouched to remove installation personnel, tools and temporary packaging."],
    briefChecklist: ["Measured plan, counter functions and wall dimensions", "Finish references, interfaces and service openings", "Delivery access and installation scope"],
    industries: ["hospitality-architectural-decor", "retail-brand-activations"],
    services: [{ label: "Integrated project fabrication", href: "/fabrication" }]
  },
  {
    id: "farmasi-boss-trip",
    title: "FARMASI · Boss Trip event collection",
    category: "Brand & event objects",
    image: "/works/farmasi-boss-trip/personalised-sailboats.jpeg",
    gallery: [
      { src: "/works/farmasi-boss-trip/personalised-sailboats.jpeg", width: 1254, height: 1254 },
      { src: "/works/farmasi-boss-trip/decorative-rings.jpeg", width: 864, height: 1536 },
      { src: "/works/farmasi-boss-trip/presentation-box.jpeg", width: 1312, height: 1199 }
    ],
    alt: "Personalised sailboat table pieces with FARMASI Boss Trip lettering",
    description: "A coordinated nautical-themed collection: personalised sailboat table pieces, decorative rings and branded presentation packaging.",
    details: ["Individual names and brand graphics connect the objects across the collection.", "Supplied project presentation visuals show the coordinated pieces and packaging."],
    briefChecklist: ["Object references, quantities and personalisation list", "Approved brand artwork and packaging requirements", "Delivery destination, schedule and intended decorative use"],
    industries: ["retail-brand-activations", "events-exhibitions"],
    services: [{ label: "Integrated project fabrication", href: "/fabrication" }]
  },
  {
    id: "modular-artificial-rock-concert-environment",
    title: "Modular rock concert environment",
    category: "Scenic environments",
    image:
      "/works/modular-artificial-rock-concert-environment/concert-rock-environment-arena-overview.jpeg",
    alt: "Arena performance with a long artificial-rock scenic environment around the stage",
    description:
      "An artificial-rock concert environment, developed as transportable EPS scenic modules and assembled for the completed performance setting.",
    details: [
      "Modular rock forms connect into a continuous stage landscape.",
      "The case study follows workshop production through to the completed arena setting."
    ],
    briefChecklist: [
      "Stage plan, access routes and maximum module sizes",
      "Performer interaction and venue requirements",
      "Installation window, touring plans and destination"
    ],
    industries: ["events-exhibitions", "museums-themed-attractions", "film-television"],
    services: [{ label: "Scenic fabrication", href: "/services/scenic-fabrication" }]
  },
  {
    id: "cosmetic-bottle-display-props",
    facts: [{"label": "Work shown", "value": "Oversized product-shaped display objects"}, {"label": "Visible finish", "value": "Coloured surfaces and applied brand graphics"}, {"label": "Components", "value": "Bottle profiles, caps and display details"}],
    title: "Cosmetic bottle display props",
    category: "Brand & retail props",
    image: "/projects/portfolio/commercial-brand-installations/molds-composite-production-10.jpeg",
    alt: "Oversized cosmetic bottle props with shaped caps, coloured surfaces and printed graphics",
    description:
      "Product-shaped display props that turn familiar cosmetic packaging into a physical focal point for a branded setting.",
    details: [
      "Bottle profiles, cap details and applied graphics establish recognisable product forms.",
      "The portfolio photograph brings together several shapes and colour treatments."
    ],
    briefChecklist: [
      "Packaging drawings or a sample, plus approved brand artwork",
      "Display dimensions, viewing distance and quantity",
      "Indoor or outdoor use, handling and mounting requirements"
    ],
    industries: ["retail-brand-activations", "events-exhibitions"],
    services: [
      { label: "Composites & molds", href: "/services/composite-fabrication" },
      { label: "CNC foam machining", href: "/services/cnc-foam-polyurethane-machining" }
    ]
  },
  {
    id: "giant-burger-display-prop",
    facts: [{"label": "Work shown", "value": "Oversized sculptural food display"}, {"label": "Detail", "value": "Individually shaped ingredient layers"}, {"label": "Visible finish", "value": "Textured and coloured surfaces"}],
    title: "Giant burger display prop",
    category: "Brand & retail props",
    image: "/projects/portfolio/commercial-brand-installations/sculptures-characters-14.jpeg",
    alt: "Large sculpted burger prop in the workshop with individually shaped ingredient layers",
    description:
      "A sculptural food display with distinct ingredient layers, textured surfaces and a recognisable oversized silhouette.",
    details: [
      "Separate ingredient forms build depth and detail across the assembled object.",
      "The workshop photograph shows the painted surface treatment and the overall composition."
    ],
    briefChecklist: [
      "Product references and the intended display size",
      "Whether visitors can touch or interact with the object",
      "Display duration, transport route and fixing method"
    ],
    industries: ["retail-brand-activations", "events-exhibitions", "film-television"],
    services: [{ label: "Scenic fabrication", href: "/services/scenic-fabrication" }]
  },
  {
    id: "classical-decorative-columns",
    facts: [{"label": "Work shown", "value": "A pair of decorative architectural columns"}, {"label": "Detail", "value": "Fluted shafts, scroll capitals and bases"}, {"label": "Visible finish", "value": "Coordinated stone-effect surface"}],
    title: "Classical decorative columns",
    category: "Architectural decor",
    image:
      "/projects/portfolio/historical-thematic-environments/historical-thematic-environments-04.jpeg",
    alt: "Two stone-effect decorative columns with fluted shafts and scroll-shaped capitals in a workshop yard",
    description:
      "Decorative columns combining fluted shafts, scroll capitals and a coordinated stone-effect finish.",
    details: [
      "The paired columns use repeated architectural details and a consistent surface treatment.",
      "Fluting, capital ornament and base profiles create the classical appearance."
    ],
    briefChecklist: [
      "Overall height, diameter and architectural drawings",
      "Decorative role, interfaces and fixing requirements",
      "Finish references, quantity and installation setting"
    ],
    industries: [
      "hospitality-architectural-decor",
      "museums-themed-attractions",
      "film-television"
    ],
    services: [
      { label: "Themed environment fabrication", href: "/services/themed-environment-fabrication" }
    ]
  },
  {
    id: "ornamental-elephant-sculpture",
    facts: [{"label": "Work shown", "value": "Ornamental elephant-head sculpture"}, {"label": "Detail", "value": "Relief decoration and curved tusks"}, {"label": "Visible finish", "value": "White sculptural surface"}],
    title: "Ornamental elephant sculpture",
    category: "Sculpture & characters",
    image: "/services/sculpture-elephant-front.jpeg",
    alt: "White elephant-head sculpture with ornate surface relief and prominent curved tusks",
    description:
      "An ornamental animal-head sculpture that combines a strong silhouette with patterned relief and sculptural tusks.",
    details: [
      "The light surface makes the carved-style decoration and layered forms visible.",
      "The head and tusks form a distinctive decorative focal point for an interior setting."
    ],
    briefChecklist: [
      "Reference artwork, desired scale and viewing angles",
      "Wall or support information and available installation space",
      "Surface finish, lighting and visitor access"
    ],
    industries: ["museums-themed-attractions", "hospitality-architectural-decor"],
    services: [{ label: "Custom fabrication capabilities", href: "/fabrication" }]
  },
  {
    id: "decorative-entrance-arch",
    facts: [{"label": "Work shown", "value": "Custom ornamental storefront surround"}, {"label": "Detail", "value": "Shaped arch profile and decorative relief"}, {"label": "Stage shown", "value": "Site installation"}],
    title: "Decorative entrance arch",
    category: "Architectural decor",
    image:
      "/projects/portfolio/commercial-brand-installations/historical-thematic-environments-25.jpeg",
    alt: "Installation of a white ornamental entrance arch against a dark storefront",
    description:
      "A shaped architectural surround that gives a storefront entrance a distinctive ornamental profile.",
    details: [
      "The installation photograph shows the decorative arch being positioned at the entrance.",
      "A light finish highlights the curved profile against the darker facade."
    ],
    briefChecklist: [
      "Measured facade drawings and clear entrance dimensions",
      "Existing structure, fixing interfaces and access constraints",
      "Exposure conditions, finish reference and installation sequence"
    ],
    industries: ["hospitality-architectural-decor", "retail-brand-activations"],
    services: [
      { label: "Themed environment fabrication", href: "/services/themed-environment-fabrication" }
    ]
  }
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function projectHref(project: Pick<Project, "id">) {
  return `/works/${project.id}`;
}

export const MAX_SELECTED_PROJECTS = 6;

export function parseSelectedProjects(value: unknown): string[] {
  const candidates =
    typeof value === "string" ? value.split(",") : Array.isArray(value) ? value : [];
  return Array.from(
    new Set(candidates.filter((id): id is string => typeof id === "string" && !!getProject(id)))
  ).slice(0, MAX_SELECTED_PROJECTS);
}

export function enquiryHref(ids: string[] = [], industry?: string) {
  const params = new URLSearchParams();
  const selected = parseSelectedProjects(ids);
  if (selected.length) params.set("selected", selected.join(","));
  if (industry) params.set("industry", industry);
  return `/contact${params.size ? `?${params}` : ""}`;
}
