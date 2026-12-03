import type { Locale } from "./locales";
import type { ProjectCopy } from "./content";

export const reliefProjectIds = ["plaster-wall-relief", "xps-topographic-relief"] as const;

type ReliefText = {
  title: string; description: string; details: string[];
  material: string; subject: string; views: [string, string];
  checklist: string[];
};
type ReliefEdition = {
  labels: [string, string];
  plaster: ReliefText; xps: ReliefText;
};
const editions: Record<Locale, ReliefEdition> = {
  tr: {
    labels: ["Malzeme", "Uygulama"],
    plaster: {
      title: "Alçı duvar rölyefi uygulaması",
      description: "İç mekân için alçı duvar rölyefi: üç boyutlu yüz profili ve duvar boyunca devam eden dalga dokusu.",
      details: ["Yüz profili duvardan öne çıkar; dalga çizgileri duvardaki kabartmayı öndeki kıvrımlı yüzeyle görsel olarak birleştirir.",
        "Tavandaki spotlar dokuyu yandan aydınlatır. Yakın ve geniş açı fotoğraflarında, ışığın kabartma derinliğini ve katmanları nasıl belirginleştirdiği görülür."],
      material: "Alçı", subject: "Figüratif iç mekân duvar kabartması",
      views: ["Figüratif yüz profili ve dalga dokusunun alçı duvardaki görünümü", "Alçı kabartmanın kıvrımlı ön elemanla birlikte iç mekândan geniş görünümü"],
      checklist: ["Duvarın ölçüleri, malzemesi ve yerinde çekilmiş fotoğraflar", "Çizim veya referans görsel, rölyef derinliği ve istenen yüzey", "Aydınlatma, şantiye konumu ve uygulama takvimi"],
    },
    xps: {
      title: "XPS rölyef harita panosu",
      description: "Norveç’teki Aurdalsstua için üretilen XPS kabartma harita panosu. Arazi, ağaçlar, yapılar ve yazı tek kompozisyonda.",
      details: ["Bu örnekte üç boyutlu arazi, küçük ölçekli yapılar ve ağaçlar pano yüzeyinden yükselir. Aurdalsstua yazısı haritanın alt bölümünde ayrı bir kabartma olarak okunur.",
        "Atölye fotoğrafları, geniş pano üzerindeki küçük detayları ve eğik ışığın rölyef derinliğini nasıl ortaya çıkardığını gösterir."],
      material: "XPS (ekstrüde polistiren)", subject: "Topografik kabartma harita panosu",
      views: ["Atölyede Aurdalsstua yazısı, arazi ve yapı detayları görülen XPS rölyef pano", "XPS harita panosunda kabartma derinliği ve ağaç detaylarının eğik görünümü"],
      checklist: ["Harita verisi, çizim veya 3B dosya ve pano ölçüleri", "Okunması gereken yazılar, minimum detay boyutu ve yüzey bitişi", "İç veya dış mekân kullanımı, montaj yüzeyi ve teslim yeri"],
    },
  },
  en: {
    labels: ["Material", "Application"],
    plaster: {
      title: "Sculptural plaster wall relief",
      description: "A custom plaster wall relief for an interior, with a three-dimensional face in profile and wave textures that extend across the wall.",
      details: ["The face projects from the wall while the wave lines visually connect the relief to the curved foreground feature.",
        "Directional ceiling light brings out the depth and ridges of the plaster. The project photographs show the composition close up and in its interior setting."],
      material: "Plaster", subject: "Figurative interior wall relief",
      views: ["Sculpted face in profile and flowing wave textures on the plaster wall", "Wide interior view of the plaster relief with the curved foreground feature"],
      checklist: ["Wall dimensions, substrate and clear site photographs", "Artwork or references, relief depth and finish", "Lighting, site location and installation schedule"],
    },
    xps: {
      title: "XPS topographic map relief panel",
      description: "A custom XPS relief map made for Aurdalsstua in Norway, with raised terrain, trees, buildings and lettering.",
      details: ["The terrain and miniature buildings rise from the panel face, with individually visible trees. Raised Aurdalsstua lettering sits below the map.",
        "The workshop photographs show small details across the panel and how angled light reveals the depth of the relief."],
      material: "XPS (extruded polystyrene)", subject: "Topographic relief map panel",
      views: ["XPS relief map panel in the workshop with Aurdalsstua lettering and raised terrain", "Oblique workshop view of the terrain, buildings and trees on the XPS relief map"],
      checklist: ["Map data, reference artwork or 3D file and panel dimensions", "Lettering, smallest important details and desired finish", "Indoor or outdoor setting, mounting surface and delivery location"],
    },
  },
  de: {
    labels: ["Material", "Anwendung"],
    plaster: {
      title: "Skulpturales Wandrelief aus Gips",
      description: "Individuelles Wandrelief aus Gips für einen Innenraum, mit einem plastischen Gesichtsprofil und über die Wand laufenden Wellenstrukturen.",
      details: ["Das Profil tritt plastisch aus der Wand hervor. Die Linien verbinden das Relief optisch mit dem geschwungenen Element davor.",
        "Gerichtetes Deckenlicht macht die Tiefe der Gipsstrukturen sichtbar. Beide Ansichten zeigen die Wirkung im Raum."],
      material: "Gips", subject: "Figürliches Innenwandrelief",
      views: ["Gesichtsprofil und fließende Wellenstrukturen auf der Gipswand", "Gesamtansicht mit dem geschwungenen Element vor dem Gipsrelief"],
      checklist: ["Wandmaße, Untergrund und Fotos vor Ort", "Zeichnung oder Referenz, Relieftiefe und Oberfläche", "Beleuchtung, Montageort und Terminplan"],
    },
    xps: {
      title: "Topografische Reliefkarte aus XPS",
      description: "Individuelles XPS-Relief für Aurdalsstua in Norwegen mit erhabenem Gelände, Bäumen, Gebäuden und Schriftzug.",
      details: ["Gelände, kleine Gebäude und Bäume heben sich von der Platte ab. Der Schriftzug Aurdalsstua steht als eigenes Relief unter der Karte.",
        "Die Werkstattbilder zeigen die Details und die Wirkung der Relieftiefe bei seitlichem Lichteinfall."],
      material: "XPS (extrudiertes Polystyrol)", subject: "Topografische Relieftafel",
      views: ["XPS-Relieftafel mit Aurdalsstua-Schriftzug und Gelände in der Werkstatt", "Seitliche Ansicht der Gelände-, Gebäude- und Baumdetails auf der XPS-Tafel"],
      checklist: ["Kartendaten, Referenz oder 3D-Datei und Tafelmaße", "Schriftzug, kleinste wichtige Details und Oberfläche", "Innen- oder Außenbereich, Montagefläche und Lieferort"],
    },
  },
  fr: {
    labels: ["Matériau", "Application"],
    plaster: {
      title: "Relief mural sculptural en plâtre",
      description: "Relief mural en plâtre réalisé pour un intérieur, avec un visage de profil en trois dimensions et des lignes ondulées sur le mur.",
      details: ["Le profil ressort du mur et les ondulations relient visuellement le relief à l’élément incurvé au premier plan.",
        "L’éclairage orienté souligne les creux et les arêtes du plâtre. Les deux vues montrent la composition dans son espace."],
      material: "Plâtre", subject: "Relief mural figuratif intérieur",
      views: ["Profil sculpté et ondulations sur le mur en plâtre", "Vue d’ensemble du relief en plâtre avec l’élément incurvé au premier plan"],
      checklist: ["Dimensions du mur, nature du support et photos sur place", "Plan ou référence, profondeur du relief et finition", "Éclairage, lieu du chantier et calendrier de pose"],
    },
    xps: {
      title: "Carte topographique en relief en XPS",
      description: "Carte en relief en XPS réalisée pour Aurdalsstua en Norvège, avec terrain, arbres, bâtiments et lettrage en saillie.",
      details: ["Le terrain, les bâtiments miniatures et les arbres se détachent du panneau. Le nom Aurdalsstua apparaît en relief sous la carte.",
        "Les photos d’atelier montrent les petits détails et les ombres qui rendent la profondeur du relief lisible."],
      material: "XPS (polystyrène extrudé)", subject: "Panneau cartographique en relief",
      views: ["Panneau cartographique en XPS avec le lettrage Aurdalsstua à l’atelier", "Vue oblique du terrain, des bâtiments et des arbres en relief sur le panneau XPS"],
      checklist: ["Données cartographiques, visuel ou fichier 3D et dimensions du panneau", "Lettrage, détails essentiels et finition souhaitée", "Usage intérieur ou extérieur, support de pose et lieu de livraison"],
    },
  },
  ru: {
    labels: ["Материал", "Применение"],
    plaster: {
      title: "Скульптурный настенный рельеф из гипса",
      description: "Гипсовый рельеф для интерьера с объёмным профилем лица и волнообразным рисунком по всей стене.",
      details: ["Лицо выступает из плоскости стены. Линии волн зрительно связывают рельеф с изогнутым элементом на переднем плане.",
        "Направленный свет подчёркивает глубину и фактуру гипса. На двух фотографиях композиция показана в интерьере."],
      material: "Гипс", subject: "Фигуративный настенный рельеф для интерьера",
      views: ["Скульптурный профиль лица и волнообразная фактура гипсовой стены", "Общий вид гипсового рельефа и изогнутого элемента на переднем плане"],
      checklist: ["Размеры стены, материал основания и фотографии места", "Эскиз, глубина рельефа и отделка", "Освещение, место и сроки монтажа"],
    },
    xps: {
      title: "Топографическая рельефная карта из XPS",
      description: "Рельефная карта из XPS для Aurdalsstua в Норвегии с объёмным рельефом местности, деревьями, зданиями и надписью.",
      details: ["Местность, миниатюрные здания и деревья выступают над плоскостью панели. Надпись Aurdalsstua расположена под картой.",
        "На фотографиях из мастерской видны мелкие детали и глубина рельефа в боковом свете."],
      material: "XPS (экструдированный пенополистирол)", subject: "Панель с топографической рельефной картой",
      views: ["Рельефная карта из XPS с надписью Aurdalsstua в мастерской", "Вид под углом на рельеф местности, здания и деревья на панели XPS"],
      checklist: ["Картографические данные, эскиз или файл 3D и размеры панели", "Надписи, важные мелкие детали и отделка", "Размещение в помещении или на улице, основание и место доставки"],
    },
  },
  ar: {
    labels: ["المادة", "الاستخدام"],
    plaster: {
      title: "نحت بارز جداري من الجبس",
      description: "نحت بارز من الجبس لمساحة داخلية، يجمع بين وجه جانبي مجسّم وخطوط متموّجة تمتد على الجدار.",
      details: ["يبرز الوجه عن سطح الجدار، فيما تربط خطوط التموج بصرياً بين النحت والعنصر المنحني في المقدمة.",
        "يبرز الضوء الموجّه عمق طبقات الجبس وملمسها. وتعرض الصورتان التكوين ضمن المساحة الداخلية."],
      material: "الجبس", subject: "نحت جداري تصويري لمساحة داخلية",
      views: ["وجه جانبي منحوت وخطوط متموّجة على الجدار الجبسي", "مشهد واسع للجدار الجبسي والعنصر المنحني في المقدمة"],
      checklist: ["أبعاد الجدار ونوع السطح وصور الموقع", "الرسم أو المرجع البصري وعمق النحت والتشطيب", "الإضاءة وموقع التركيب والجدول الزمني"],
    },
    xps: {
      title: "لوحة خريطة طبوغرافية بارزة من XPS",
      description: "خريطة بارزة من XPS أُنتجت لمشروع Aurdalsstua في النرويج، وتجمع تضاريس وأشجاراً ومباني وحروفاً مجسّمة.",
      details: ["تبرز التضاريس والأشجار والمباني المصغّرة عن سطح اللوحة، ويظهر اسم Aurdalsstua أسفل الخريطة بحروف بارزة.",
        "تُظهر صور الورشة التفاصيل الصغيرة وكيف يكشف الضوء المائل عن عمق التضاريس."],
      material: "XPS (بوليسترين مبثوق)", subject: "لوحة خرائط طبوغرافية بارزة",
      views: ["لوحة الخريطة من XPS في الورشة مع تضاريس بارزة واسم Aurdalsstua", "لقطة مائلة لتفاصيل التضاريس والمباني والأشجار على لوحة XPS"],
      checklist: ["بيانات الخريطة أو رسم مرجعي أو ملف ثلاثي الأبعاد وأبعاد اللوحة", "النص المطلوب وأصغر التفاصيل المهمة ونوع التشطيب", "الاستخدام الداخلي أو الخارجي وسطح التثبيت ووجهة التسليم"],
    },
  },
};

export function reliefProjectsCopy(locale: Locale): Record<(typeof reliefProjectIds)[number], ProjectCopy> {
  const { labels, plaster, xps } = editions[locale];
  const copy = (project: ReliefText): ProjectCopy => ({
    title: project.title,
    description: project.description,
    details: project.details,
    facts: [{ label: labels[0], value: project.material }, { label: labels[1], value: project.subject }],
    briefChecklist: project.checklist,
    gallery: project.views.map(view => ({ alt: view, caption: view + "." })),
  });
  return { "plaster-wall-relief": copy(plaster), "xps-topographic-relief": copy(xps) };
}
