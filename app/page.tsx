import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "https://epslam.com" } };
import { services } from "./site-content";

export default function Home() {
  return (
    <>
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <div className="eyebrow">İstanbul • Ferhatpaşa</div>
              <h1>EPS ile fikrinize <span>form veriyoruz.</span></h1>
              <p className="lead">2D ve 3D modelleme, rölyef, mimari dekorasyon ve özel strafor üretimleri. Çizimden, modelden veya yalnızca referans görselden üretime geçiyoruz.</p>
              <div className="actions">
                <a className="button" href="/iletisim">Projeniz İçin Teklif Al</a>
                <a className="button outline" href="/projeler">Uygulama Alanları</a>
              </div>
              <div className="stats">
                <div><strong>2D + 3D</strong><span>Özel üretim kabiliyeti</span></div>
                <div><strong>EPS</strong><span>Hafif ve ölçeklenebilir üretim</span></div>
                <div><strong>İstanbul</strong><span>Ferhatpaşa üretim tesisi</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-ring ring-a" />
              <div className="hero-ring ring-b" />
              <div className="hero-plate">
                <span>EPSLAM</span>
                <small>Fikir → Model → Üretim → Teslim</small>
              </div>
            </div>
          </div>
        </section>

        <section id="hizmetler" className="section soft">
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow">Üretim alanları</div><h2>Strafordan çok daha fazlasını üretiyoruz.</h2></div>
              <p>Standart ürün satmaktan çok, ihtiyaca göre şekillenen proje bazlı üretime odaklanıyoruz.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => <Link className="service-card service-link" href={"/hizmetler/" + service.slug} key={service.slug}><span>{String(index + 1).padStart(2, "0")}</span><h3>{service.title}</h3><p>{service.description}</p><strong>Hizmeti incele →</strong></Link>)}
            </div>
          </div>
        </section>

        <section id="projeler" className="section">
          <div className="wrap section-head spaced">
            <div><div className="eyebrow">Uygulama alanları</div><h2>İşinize uygun üretim yöntemini bulun.</h2></div>
            <Link className="button outline" href="/projeler">Uygulamaları incele</Link>
          </div>
        </section>
        <section id="uretim" className="section dark">
          <div className="wrap">
            <div className="section-head">
              <div><div className="eyebrow red">Nasıl çalışıyoruz?</div><h2>Dosyadan bitmiş ürüne.</h2></div>
              <p>Üretime geçmeden önce ölçü, malzeme ve uygulama detaylarını netleştiriyoruz.</p>
            </div>
            <div className="process">
              <article><span>01 / BRİEF</span><h3>İhtiyacı Anlarız</h3><p>Ölçü, adet, kullanım alanı ve teslim beklentisini belirleriz.</p></article>
              <article><span>02 / MODEL</span><h3>Modeli Hazırlarız</h3><p>2D çizim, 3D model veya referans görsel üretime uygun hale getirilir.</p></article>
              <article><span>03 / ÜRETİM</span><h3>Kesim & Form</h3><p>CNC, sıcak tel ve el işçiliği ile EPS forma dönüştürülür.</p></article>
              <article><span>04 / TESLİM</span><h3>Yüzey & Sevkiyat</h3><p>Projeye göre yüzey, boya, paketleme ve teslim süreci tamamlanır.</p></article>
            </div>
          </div>
        </section>

        <section id="kurumsal" className="section">
          <div className="wrap about-grid">
            <div className="about-panel"><div className="eyebrow light">EPSLAM YAPI</div><div><strong>EPS</strong><p>Hafiflik, ölçeklenebilirlik ve tasarım özgürlüğünü üretim tecrübesiyle bir araya getiriyoruz.</p></div></div>
            <div className="about-copy">
              <div className="eyebrow">Kurumsal üretim</div>
              <h2>Projeyi yalnızca kesmiyoruz; üretilebilir hale getiriyoruz.</h2>
              <p>EPSLAM, İstanbul Ferhatpaşa’daki üretim yapısıyla mimari uygulamalardan etkinlik dekorlarına, rölyeflerden büyük ölçekli 3D formlara kadar farklı sektörler için özel üretim yapar.</p>
              <p>Çizim, 3D model, referans görsel veya fikir üzerinden ölçü ve uygulama koşullarına uygun üretim planı oluşturuyoruz.</p>
            </div>
          </div>
        </section>

        <section id="iletisim" className="section soft">
          <div className="wrap section-head spaced">
            <div><div className="eyebrow">İletişim</div><h2>Projenizi konuşalım.</h2><p>Ferhatpaşa, Karadeniz Cad. No: 131, Ataşehir / İstanbul</p></div>
            <Link className="button" href="/iletisim">Teklif ve iletişim</Link>
          </div>
        </section>
      </main>
    </>
  );
}
