import type { Locale } from "./locales";

type DeliveryCopy = {
  title: string;
  meta: string;
  checklist: string;
  examples: { title: string; text: string; industry: string }[];
};

// Destination guidance for European buyers. The examples are planning
// questions, separate from the portfolio of completed projects.
const guides: Partial<Record<Locale, DeliveryCopy>> = {
  tr: {
    title: "İstanbul’dan Avrupa’ya proje teslimi",
    meta: "İstanbul’da sahne dekorları, dev reklam objeleri, heykeller ve projeye özel mobilyalar üretiyoruz. Projelerimizi inceleyin, imalat için teklif isteyin.",
    checklist: "Teslimat fiyatını etkileyen üç ayrıntı",
    examples: [
      { title: "Kurulum saati belli bir sahne dekoru", text: "Gösteri tarihiyle birlikte aracın alana girebileceği saatleri paylaşın. Mekân randevuyla çalışıyorsa rezervasyonu ve boşaltmayı kimin üstleneceğini belirtin.", industry: "events-exhibitions" },
      { title: "Üst kata çıkacak bir karşılama bankosu", text: "Asansör kapısını, kabin derinliğini ve koridorun en dar dönüşünü ölçün. Taşıma yolunun fotoğrafıyla bankoyu nereden böleceğimizi ve ek yerlerini nasıl gizleyeceğimizi planlayabiliriz.", industry: "hospitality-architectural-decor" },
      { title: "Birden fazla mağazada kullanılacak bir stand", text: "Teslimat sırasına göre posta kodlarını ve her mağazaya gidecek adedi yazın. Stand başka mağazalara da taşınacaksa tekrar kullanılabilen sandıkları ve yerinde montajı birlikte planlayalım.", industry: "retail-brand-activations" }
    ]
  },
  en: {
    title: "Project delivery from Istanbul to Europe",
    meta: "Stage sets, giant props and bespoke interiors made in Istanbul for European agencies and architects. Explore projects and request a fabrication quote.",
    checklist: "Three details that change a delivery quote",
    examples: [
      { title: "A stage set with a fixed load-in", text: "Send the loading slot as well as the show date. If the venue only accepts a lorry at certain hours, include the booking contact and tell us who will unload.", industry: "events-exhibitions" },
      { title: "A reception desk going upstairs", text: "Measure the lift door, cabin depth and tightest turn. A photo of the route helps us choose where to split the counter and how to conceal the joints.", industry: "hospitality-architectural-decor" },
      { title: "A display touring several shops", text: "List the postcodes in order, the quantity for each stop and whether the same pieces will travel again. We can then discuss reusable crates and local assembly.", industry: "retail-brand-activations" }
    ]
  },
  de: {
    title: "Projektlieferung von Istanbul nach Europa",
    meta: "Wir fertigen Bühnenbilder, XXL-Produktmodelle und individuelle Innenausbauten in Istanbul für Projekte in Europa. Referenzen ansehen und Angebot anfragen.",
    checklist: "Drei Angaben, die den Lieferpreis beeinflussen",
    examples: [
      { title: "Bühnenbild mit festem Zeitfenster", text: "Nennen Sie neben dem Veranstaltungstermin auch das Zeitfenster für die Anlieferung. Wer meldet den Lkw an und wer übernimmt das Entladen vor Ort?", industry: "events-exhibitions" },
      { title: "Empfangstheke im Obergeschoss", text: "Messen Sie Aufzugtür, Kabinentiefe und die engste Kurve im Flur. Fotos vom Transportweg helfen uns, die Theke zu unterteilen und die Fugen unauffällig zu platzieren.", industry: "hospitality-architectural-decor" },
      { title: "Displays für mehrere Filialen", text: "Geben Sie die Postleitzahlen in Lieferreihenfolge, Stückzahlen je Standort und geplante Standortwechsel an. So können wir Mehrwegkisten und die Montage vor Ort einplanen.", industry: "retail-brand-activations" }
    ]
  },
  fr: {
    title: "Livraison de vos décors d’Istanbul en Europe",
    meta: "Décors de scène, objets géants et mobilier sur mesure fabriqués à Istanbul pour vos projets en Europe. Découvrez nos réalisations et demandez un devis.",
    checklist: "Trois précisions qui influent sur le coût du transport",
    examples: [
      { title: "Un décor à livrer à heure fixe", text: "Précisez le créneau de livraison en plus de la date du spectacle. Qui réserve l’accès du camion au quai et qui assure le déchargement sur place ?", industry: "events-exhibitions" },
      { title: "Une banque d’accueil à l’étage", text: "Mesurez la porte et la profondeur de l’ascenseur ainsi que le virage le plus serré. Des photos du trajet nous aideront à placer les raccords entre modules de façon discrète.", industry: "hospitality-architectural-decor" },
      { title: "Un présentoir pour plusieurs boutiques", text: "Listez les codes postaux dans l’ordre de livraison, les quantités par boutique et les éventuels transferts. Nous pourrons étudier des caisses réutilisables et le montage sur place.", industry: "retail-brand-activations" }
    ]
  }
};

export const europeanGuide = (locale: Locale) => guides[locale];
