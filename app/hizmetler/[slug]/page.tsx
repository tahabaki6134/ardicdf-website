import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureGallery from "../../architecture-gallery";
import { services, siteUrl } from "../../site-content";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug}=await params;
  const service=services.find(v=>v.slug===slug);
  if(!service) return {};
  const url=siteUrl+"/hizmetler/"+slug;
  return {title:service.title,description:service.description,alternates:{canonical:url},openGraph:{title:service.title,description:service.description,url}};
}
export default async function Detail({params}:Props) {
  const {slug}=await params;
  const service=services.find(v=>v.slug===slug);
  if(!service) notFound();
  return <main>
    <section className="page-intro"><div className="wrap">
      <nav className="crumb" aria-label="Sayfa yolu"><Link href="/">Ana Sayfa</Link><span aria-hidden="true">/</span><Link href="/hizmetler">Hizmetler</Link><span aria-hidden="true">/</span><span aria-current="page">{service.title}</span></nav>
      <div className="eyebrow">EPSLAM üretim hizmetleri</div><h1>{service.title}</h1><p className="lead">{service.description}</p>
    </div></section>
    <section className="section soft"><div className="wrap detail-grid">
      <article className="about-copy"><h2>Nasıl çalışıyoruz?</h2><p>{service.detail}</p><h2>Teklif için ne gerekli?</h2><p>Ölçü, adet, kullanım yeri ve hedef teslim tarihini iletin. Varsa çizim, model veya referans görseli e-postanıza ekleyin.</p><Link className="button" href="/iletisim">Teklif iste</Link></article>
      <aside className="service-card"><h2>Uygulama örnekleri</h2><ul className="bullet">{service.examples.map(e=><li key={e}>{e}</li>)}</ul><Link className="text-link" href="/hizmetler">Tüm hizmetler →</Link></aside>
    </div></section>
    {["mimari-elemanlar", "rolyef-dekor", "3d-strafor-modelleme", "ozel-uretim"].includes(service.slug) && <section className="section"><div className="wrap"><ArchitectureGallery service={service.slug} /></div></section>}
  </main>;
}
