const categories = [
  {
    "category": "sutunlar",
    "title": "Sütunlar",
    "images": [
      {
        "slug": "iyon-sutun-cifti",
        "title": "İyon sütun çifti",
        "alt": "İyon başlıklı, yivli gövdeli ve yuvarlak kaideli iki dekoratif sütun."
      }
    ]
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
      }
    ]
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
    ]
  }
];
export default function ArchitectureGallery(){
  return <section className="architecture-gallery" id="mimari-galeri" aria-labelledby="architecture-gallery-heading">
    <div className="eyebrow">Ürün Galerisi</div>
    <h2 id="architecture-gallery-heading">Mimari elemanlar</h2>
    <nav className="gallery-nav" aria-label="Mimari ürün kategorileri">
      {categories.map(category=><a key={category.category} href={"#"+category.category}>{category.title}</a>)}
    </nav>
    {categories.map(category=><section key={category.category} id={category.category} className="gallery-category" aria-labelledby={category.category+"-label"}>
      <h3 id={category.category+"-label"}>{category.title}</h3>
      <div className="gallery-items">
        {category.images.map(item=><figure className="gallery-item" key={item.slug}>
          <a href={"/urunler/mimari-elemanlar/"+item.slug+".webp"} target="_blank" rel="noopener noreferrer" aria-label={item.title+" görselini büyüt"}>
            <img src={"/urunler/mimari-elemanlar/"+item.slug+".webp"} alt={item.alt} width={900} height={1125} loading="lazy" decoding="async" />
          </a>
          <figcaption>{item.title}</figcaption>
        </figure>)}
      </div>
    </section>)}
    <p className="gallery-note">Ürün görsellerinin arka planları katalog için düzenlenmiştir.</p>
  </section>;
}
