import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBlock from "../contact-block";
import ArchitectureGallery from "../architecture-gallery";
import { services, siteUrl } from "../site-content";

const pages = {
  hizmetler: { title: "Strafor Üretim Hizmetleri", intro: "CNC, sıcak tel kesim ve el işçiliğiyle projeye özel 2D ve 3D EPS üretimi." },
  projeler: { title: "Uygulama Alanları", intro: "Mimari detaylardan etkinlik dekorlarına, EPS ile üretilebilen işlere örnekler." },
  uretim: { title: "Üretim Süreci", intro: "Çizimden modellemeye, kesimden yüzey ve sevkiyata, projenizin ihtiyacına göre ilerliyoruz." },
  kurumsal: { title: "EPSLAM Yapı Hakkında", intro: "İstanbul Ferhatpaşa’da mimari dekorasyon, rölyef ve özel strafor üretimi." },
  iletisim: { title: "İletişim ve Teklif", intro: "Ölçü, adet ve teslim tarihinizi paylaşın; uygun üretim yöntemini birlikte belirleyelim." },
} as const;

const steps = [
  ["01","Proje bilgisi","Ölçü, adet, kullanım yeri ve teslim tarihi üzerinden ihtiyaç belirlenir."],
  ["02","Üretime hazırlık","Çizim veya 3D model, malzeme, işleme ve taşıma koşullarıyla birlikte değerlendirilir."],
  ["03","Kesim ve işleme","Forma ve yüzeye göre CNC işleme, sıcak tel kesim ya da el işçiliği seçilir."],
  ["04","Yüzey ve teslim","Bitiş, varsa birleştirme ve paketleme projenin teslim şekline göre planlanır."]
];

export function generateStaticParams() { return Object.keys(pages).map((section) => ({ section })); }
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const page = pages[section as keyof typeof pages];
  if (!Object.prototype.hasOwnProperty.call(pages, section) || !page) return {};
  const url = siteUrl + "/" + section;
  return { title: page.title, description: page.intro, alternates: { canonical: url }, openGraph: {title: page.title, description: page.intro, url} };
}

export default async function Section({ params }: Props) {
  const { section } = await params;
  const page = pages[section as keyof typeof pages];
  if (!Object.prototype.hasOwnProperty.call(pages, section) || !page) notFound();
  return <main>
    <section className="page-intro"><div className="wrap">
      <nav className="crumb" aria-label="Sayfa yolu"><Link href="/">Ana Sayfa</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <div className="eyebrow">EPSLAM Yapı</div><h1>{page.title}</h1><p className="lead">{page.intro}</p>
    </div></section>
    {section === "iletisim" ? <ContactBlock /> :
    <section className="section soft"><div className="wrap">
      {section === "hizmetler" && <div className="service-grid">{services.map((s, i) => <Link className="service-card service-link" key={s.slug} href={"/hizmetler/" + s.slug}><span>{String(i + 1).padStart(2, "0")}</span><h2>{s.title}</h2><p>{s.description}</p><strong>Detayı incele →</strong></Link>)}</div>}
      {section === "projeler" && <><ArchitectureGallery /><div className="service-grid">{services.filter((s)=>s.slug !== "ozel-uretim").map(s => <article key={s.slug} className="service-card"><h2>{s.title}</h2><ul className="bullet">{s.examples.map(e=><li key={e}>{e}</li>)}</ul><Link className="text-link" href={"/hizmetler/" + s.slug}>Üretim detayları →</Link></article>)}</div></>}
      {section === "uretim" && <div className="service-grid">{steps.map(([n, title, desc]) => <article className="service-card" key={n}><span>{n}</span><h2>{title}</h2><p>{desc}</p></article>)}</div>}
      {section === "kurumsal" && <article className="about-copy stand-alone"><h2>Ölçüye özel üretim</h2><p>EPSLAM Yapı, Ferhatpaşa’daki üretim tesisinde EPS modelleme ve kesim, mimari profil, kabartmalı yüzey ve dekor elemanları için proje bazlı çalışır.</p><p>Parçanın nerede kullanılacağını ve nasıl teslim edileceğini baştan konuşarak tasarımı üretim koşullarına uyarlarız.</p><Link className="text-link" href="/uretim">Üretim adımları →</Link></article>}
      <div className="actions"><Link className="button" href="/iletisim">Projeniz için teklif alın</Link></div>
    </div></section>}
  </main>;
}
