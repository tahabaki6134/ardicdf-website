const categories = [
  {
    "category": "sutunlar",
    "title": "Sütunlar",
    "images": [
      {
        "slug": "iyon-sutun-cifti",
        "title": "İyon sütun çifti",
        "alt": "İyon başlıklı, yivli gövdeli ve yuvarlak kaideli iki dekoratif sütun."
      },
      {
        "slug": "yesil-burmali-sutun",
        "title": "Yeşil burmalı sütun",
        "alt": "Yeşil, burgu biçimli dekoratif sütun."
      },
      {
        "slug": "beyaz-spiral-sutun",
        "title": "Beyaz spiral sütun",
        "alt": "Spiral yivlere sahip beyaz dekoratif sütun gövdesi."
      }
    ],
    "service": "mimari-elemanlar"
  },
  {
    "category": "sutun-basliklari",
    "title": "Sütun Başlıkları",
    "images": [
      {
        "slug": "kare-sutun-basligi",
        "title": "Kare sütun başlığı",
        "alt": "Kare üst tablalı, kıvrımlı ve yaprak rölyefli beyaz EPS sütun başlığı."
      },
      {
        "slug": "oymali-sutun-basligi",
        "title": "Oymalı sütun başlığı",
        "alt": "Yuvarlak kaideli, akantus yapraklı beyaz EPS sütun başlığı."
      },
      {
        "slug": "ip-bordurlu-sutun-basligi",
        "title": "İp bordürlü sütun başlığı",
        "alt": "Halat görünümlü bordüre ve oymalı gövdeye sahip mavi sütun başlığı."
      }
    ],
    "service": "mimari-elemanlar"
  },
  {
    "category": "dekoratif-konsollar",
    "title": "Dekoratif Konsollar",
    "images": [
      {
        "slug": "dekoratif-konsol",
        "title": "Oyma motifli dekoratif konsol",
        "alt": "Kavisli gövdeli ve kabartma motifli beyaz EPS dekoratif duvar konsolu."
      }
    ],
    "service": "mimari-elemanlar"
  },
  {
    "category": "rolyef-panelleri",
    "title": "Rölyef Panelleri",
    "service": "rolyef-dekor",
    "images": [
      {
        "slug": "geometrik-rolyef-panel",
        "title": "Geometrik rölyef panel",
        "alt": "Tekrarlanan geometrik desenli beyaz kabartma panel."
      },
      {
        "slug": "kivrimli-rolyef-panel",
        "title": "Kıvrımlı rölyef panel",
        "alt": "Kıvrımlı motiflerle işlenmiş açık renkli dekoratif kabartma panel."
      }
    ]
  },
  {
    "category": "figurlu-rolyefler",
    "title": "Figürlü Rölyefler",
    "service": "rolyef-dekor",
    "images": [
      {
        "slug": "aslan-basi-rolyef",
        "title": "Aslan başı rölyefi",
        "alt": "Renkli ve üç boyutlu aslan başı kabartması."
      }
    ]
  },
  {
    "category": "eps-figurler",
    "title": "EPS Figürler",
    "service": "3d-strafor-modelleme",
    "images": [
      {
        "slug": "sari-ayi-figuru",
        "title": "Sarı ayı figürü",
        "alt": "Kırmızı papyonlu ve el sallayan sarı ayı figürü."
      },
      {
        "slug": "ham-eps-karakter",
        "title": "Ham EPS karakter modeli",
        "alt": "Uzun kulaklı, boyasız beyaz EPS karakter modeli."
      }
    ]
  }
];
const titles: Record<string, string> = {
  "mimari-elemanlar": "Mimari elemanlar",
  "rolyef-dekor": "Rölyef ve dekor",
  "3d-strafor-modelleme": "3D EPS modeller"
};
export default function ArchitectureGallery({service}: {service?: string} = {}){
  const visible = service ? categories.filter(category=>category.service === service) : categories;
  return <section className="architecture-gallery" id={service && service !== "mimari-elemanlar" ? service+"-galeri" : "mimari-galeri"} aria-labelledby="architecture-gallery-heading">
    <div className="eyebrow">Ürün Galerisi</div>
    <h2 id="architecture-gallery-heading">{service ? titles[service] : "Ürün ve model örnekleri"}</h2>
    <nav className="gallery-nav" aria-label="Ürün kategorileri">
      {visible.map(category=><a key={category.category} href={"#"+category.category}>{category.title}</a>)}
    </nav>
    {visible.map(category=><section key={category.category} id={category.category} className="gallery-category" aria-labelledby={category.category+"-label"}>
      <h3 id={category.category+"-label"}>{category.title}</h3>
      <div className="gallery-items">
        {category.images.map(item=><figure className="gallery-item" key={item.slug}>
          <a href={"/urunler/"+category.service+"/"+item.slug+".webp"} target="_blank" rel="noopener noreferrer" aria-label={item.title+" görselini büyüt"}>
            <img src={"/urunler/"+category.service+"/"+item.slug+".webp"} alt={item.alt} width={900} height={1125} loading="lazy" decoding="async" />
          </a>
          <figcaption>{item.title}</figcaption>
        </figure>)}
      </div>
    </section>)}
    <p className="gallery-note">Ürün görsellerinin arka planları katalog için düzenlenmiştir.</p>
  </section>;
}
