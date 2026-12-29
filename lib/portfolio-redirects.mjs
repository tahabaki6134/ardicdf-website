// Exact original files moved between albums. Only byte-identical destinations.
export const portfolioRedirects = [
  ["/projects/portfolio/artificial-rock-organic-forms/artificial-rock-organic-forms-08.jpeg",
   "/projects/portfolio/historical-thematic-environments/artificial-rock-organic-forms-08.jpeg"],
  ["/projects/portfolio/historical-thematic-environments/historical-thematic-environments-25.jpeg",
   "/projects/portfolio/commercial-brand-installations/historical-thematic-environments-25.jpeg"],
  ["/projects/portfolio/historical-thematic-environments/historical-thematic-environments-26.jpeg",
   "/projects/portfolio/commercial-brand-installations/historical-thematic-environments-26.jpeg"],
  ["/projects/portfolio/historical-thematic-environments/historical-thematic-environments-28.jpeg",
   "/projects/portfolio/sculptures-characters/historical-thematic-environments-28.jpeg"],
  ["/projects/portfolio/molds-composite-production/molds-composite-production-10.jpeg",
   "/projects/portfolio/commercial-brand-installations/molds-composite-production-10.jpeg"],
  ["/projects/portfolio/sculptures-characters/sculptures-characters-05.jpeg",
   "/projects/portfolio/commercial-brand-installations/sculptures-characters-05.jpeg"],
  ["/projects/portfolio/sculptures-characters/sculptures-characters-06.jpeg",
   "/projects/portfolio/commercial-brand-installations/sculptures-characters-06.jpeg"],
  ["/projects/portfolio/sculptures-characters/sculptures-characters-07.jpeg",
   "/projects/portfolio/commercial-brand-installations/sculptures-characters-07.jpeg"],
  ["/projects/portfolio/sculptures-characters/sculptures-characters-08.jpeg",
   "/projects/portfolio/commercial-brand-installations/sculptures-characters-08.jpeg"],
  ["/projects/portfolio/sculptures-characters/sculptures-characters-14.jpeg",
   "/projects/portfolio/commercial-brand-installations/sculptures-characters-14.jpeg"],
  ["/projects/portfolio/commercial-brand-installations/commercial-brand-installations-09.jpeg-8",
   "/projects/portfolio/commercial-brand-installations/commercial-brand-installations-09.jpeg"]
].map(([source, destination]) => ({ source, destination, permanent: true }));

export const turkishServices = {
  "/cnc-strafor-isleme": "/imalat/cnc",
  "/strafor-heykel-uretimi": "/imalat/strafor-eps-xps",
  "/eps-xps-cnc-isleme": "/imalat/strafor-eps-xps",
  "/polyester-heykel-uretimi": "/services/fiberglass-sculpture",
  "/tematik-dekorasyon": "/industries/museums-themed-attractions",
  "/tema-park-dekor-uretimi": "/industries/museums-themed-attractions",
  "/avm-ve-ticari-mekan-dekorasyonu": "/industries/retail-brand-activations",
  "/yapay-kaya-uretimi": "/works/artificial-rock-organic-forms",
  "/rolyef-ve-mimari-dekor": "/industries/hospitality-architectural-decor",
  "/buyuk-olcekli-3d-baski": "/imalat/3d-baski",
  "/maket-ve-prototip-uretimi": "/industries/prototypes-display-models",
  "/sahne-fuar-ve-etkinlik-dekoru": "/industries/events-exhibitions"
};
