import Image from "next/image";
import Link from "next/link";
import { commissions, serviceInfo, servicePhotos, rock, propExamples, workshopRock, farmasi } from "@/lib/i18n/commissions";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pagePath, serviceIds, type Page, type ServiceId } from "@/lib/i18n/routes";
import { concertDetailImages } from "@/lib/site-showcase";
import { getProject } from "@/lib/projects";
import { localizedContent } from "@/lib/i18n/content";
import { methodCopy } from "@/lib/i18n/methods";
import { MethodEvidence } from "./method-evidence";

type Props = { locale: Locale; t: Dictionary };

export function RelatedServices({ locale, t, current }: Props & { current?: string }) {
  const links: Page[] = [
    ...serviceIds.map(id => ({ kind: "service" as const, id })),
    { kind: "industry", id: "events-exhibitions" }
  ];
  const copy = commissions(locale);
  return <nav className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-y border-ink/15 py-4" aria-label={t.nav_services}>
    {links.filter(link => link.id !== current).map(link =>
      <Link key={link.id} className="text-link py-2 text-sm" href={pagePath(locale, link)}>
        {link.kind === "industry" ? copy.options[3] : copy.options[link.id === "fiberglass-sculpture" ? 2 : link.id === "giant-props" ? 0 : 1]} <span aria-hidden="true">↗</span>
      </Link>)}
  </nav>;
}

export function DeliveryCheck({ locale, t }: Props) {
  const copy = commissions(locale);
  return <section className="mt-10 border-s-2 border-bronze ps-5 md:ps-8">
    <h2 className="font-display text-3xl">{copy.deliveryTitle}</h2>
    <div className="mt-4 grid gap-x-10 gap-y-4 text-base leading-7 text-ink/80 md:grid-cols-2">
      <p>{copy.delivery}</p><p>{copy.quality}</p>
    </div>
    <Link href={pagePath(locale, {kind:"planning"})} className="text-link mt-4 inline-block">{t.guide_link} ↗</Link>
  </section>;
}

export function ConcertPhotos({locale}: {locale:Locale}) {
  const alts = commissions(locale).rockPhotos;
  return <div className="mt-8 grid gap-6 sm:grid-cols-2">
    {[...workshopRock, ...concertDetailImages].map((src, index) => <figure className={index === 2 ? "sm:col-span-2" : ""} key={src}>
      <a className={"relative block bg-smoke/30 " + (index === 2 ? "aspect-video" : "aspect-[4/3]")} href={src}>
        <Image src={src} alt={alts[index]} fill sizes={index === 2 ? "90vw" : "(min-width:640px) 45vw, 90vw"} className="object-contain" />
      </a>
      <figcaption className="mt-2 text-sm leading-6 text-ink/75">{alts[index]}</figcaption>
    </figure>)}
  </div>;
}

export function CommissionPage({ locale, t, id }: Props & { id: ServiceId }) {
  const c = commissions(locale);
  const content = localizedContent(locale);
  const copy = serviceInfo(locale, id);
  const glass = id === "fiberglass-sculpture", scenic = id === "scenic-fabrication";
  const examples = glass ? [] : scenic ? [rock] : propExamples.slice(1);
  const href = pagePath(locale, { kind: "contact" }) + "?service=" + id + (glass ? "&method=glass" : scenic ? "&industry=events-exhibitions" : "") + "#brief";
  return <>
    <section className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] xl:gap-14">
      <div className="min-w-0">
        <Link className="eyebrow" href={pagePath(locale, { kind:"workshop" })}>{t.nav_workshop} · İstanbul</Link>
        <h1 className={`mt-4 text-balance font-display text-4xl leading-tight sm:text-5xl xl:text-6xl ${locale === "de" ? "hyphens-auto" : "hyphens-manual"}`}>{copy.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/80">{copy.description}</p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link className="button-primary" href={href}>{t.nav_contact} ↗</Link>
          <a href="#examples" className="text-link">{glass ? t.nav_workshop : t.nav_works} ↓</a>
        </div>
      </div>
      <Link href={pagePath(locale, glass ? {kind:"archive",id:"molds-composite-production"} : {kind:"project",id:scenic ? rock : propExamples[0]})} className="relative block aspect-[4/3] overflow-hidden bg-smoke/40">
        <Image src={servicePhotos[id]} alt={copy.alt} priority fill sizes="(min-width:1280px) 580px, (min-width:1024px) 45vw, 94vw" className={glass ? "object-contain" : "object-cover"} />
      </Link>
    </section>
    <RelatedServices locale={locale} t={t} current={id} />
    <div className="mt-10 grid gap-7 md:grid-cols-3">{copy.sections.map((paragraph, i) =>
      <section key={i} className="min-w-0"><span className="eyebrow" aria-hidden="true">0{i+1}</span>
        <h2 className="mt-2 font-display text-2xl">{c.steps[i]}</h2>
        <p className="mt-3 leading-7 text-ink/80">{paragraph}</p>
      </section>)}
    </div>
    <div id="examples" className="scroll-mt-24">
      {glass ? <MethodEvidence locale={locale} t={t} id="glass" /> : <>
        <h2 className="mt-12 font-display text-3xl md:text-4xl">{t.works_title}</h2>
        <div className={"mt-6 grid gap-x-6 gap-y-9 " + (scenic ? "" : "md:grid-cols-3")}>
          {examples.map(projectId => {
            const project = getProject(projectId)!;
            const details = content.projects[projectId];
            const alt = details.gallery?.[0]?.alt || (projectId === propExamples[2] ? c.projectAlts[0] : c.projectAlts[1]);
            return <article className="min-w-0" key={projectId}>
              <Link className="group block" href={pagePath(locale, { kind:"project", id:projectId })}>
                <div className={"relative overflow-hidden bg-smoke/30 " + (scenic ? "aspect-[2/1]" : "aspect-[4/3]")}>
                  <Image src={scenic ? workshopRock[1] : project.image} alt={scenic ? c.rockPhotos[1] : alt} fill sizes={scenic ? "90vw" : "(min-width:768px) 30vw, 90vw"} className="object-contain" />
                </div>
                <h3 className="mt-4 font-display text-2xl group-hover:text-bronze">{details.title} ↗</h3>
              </Link>
              <p className="mt-2 max-w-2xl leading-7 text-ink/75">{details.description}</p>
            </article>;
          })}
        </div>
      </>}
    </div>
    <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
      {(glass ? ["glass", "tooling"] : scenic ? ["foam", "cnc"] : ["printing", "cnc"]).map(method =>
        <Link key={method} className="text-link" href={pagePath(locale,{kind:"method",id:method})}>{methodCopy(locale,method).title} ↗</Link>)}
      {scenic && <Link className="text-link" href={pagePath(locale,{kind:"industry",id:"museums-themed-attractions"})}>{c.themed.title} ↗</Link>}
      {!glass && !scenic && <Link className="text-link" href={pagePath(locale,{kind:"project",id:propExamples[0]})}>{content.projects[propExamples[0]].title} ↗</Link>}
      {!glass && !scenic && <Link className="text-link" href={pagePath(locale,{kind:"project",id:farmasi})}>{content.projects[farmasi].title} ↗</Link>}
    </div>
    <DeliveryCheck locale={locale} t={t} />
    <Link className="button-primary mt-8" href={href}>{t.nav_contact} ↗</Link>
  </>;
}
