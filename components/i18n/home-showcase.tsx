import { commissions } from "@/lib/i18n/commissions";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/dictionary";
import { localizedContent } from "@/lib/i18n/content";
import { methodIds, methodCopy } from "@/lib/i18n/methods";
import { pagePath } from "@/lib/i18n/routes";
import { concertDetailImages } from "@/lib/site-showcase";
import { getProject } from "@/lib/projects";

type Props = { locale: Locale; t: Dictionary };
export function HomeShowcase({ locale, t }: Props) {
  const content = localizedContent(locale);
  const stage = "modular-artificial-rock-concert-environment";
  const stageTitle = content.projects[stage].title;
  return <section className="studio-hero" aria-labelledby="studio-title">
    <div className="studio-copy">
      <p className="studio-kicker">{t.hero_eyebrow}</p>
      <h1 id="studio-title" className="font-display">{t.hero_title}{" "}<span>{t.hero_accent}</span></h1>
      <p className="studio-description">{t.hero_intro}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link className="studio-quote" data-track-location="home-hero" href={pagePath(locale, { kind: "contact" }) + "#brief"}>{t.nav_contact} <span aria-hidden="true">↗</span></Link>
        <Link href={pagePath(locale, { kind: "works" })} className="studio-link">{t.all_projects} <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
    <Link href={pagePath(locale, { kind: "project", id: stage })} className="studio-photo">
      <Image src={concertDetailImages[1]} alt={commissions(locale).rockPhotos[3]} fill priority sizes="(min-width: 1440px) 806px, (min-width: 900px) 56vw, 100vw" className="object-cover" />
      <span className="studio-caption">{stageTitle}<span aria-hidden="true">↗</span></span>
    </Link>
  </section>;
}

export function FeaturedProjects({ locale, t }: Props) {
  const { projects } = localizedContent(locale);
  const featured = ["plaster-wall-relief", "farmasi-boss-trip", "cosmetic-bottle-display-props"];
  return <section id="featured-projects" className="mt-12 md:mt-16" aria-labelledby="featured-title">
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 id="featured-title" className="font-display text-4xl tracking-tight md:text-5xl">{t.works_title}</h2>
      <Link className="text-link py-2" href={pagePath(locale, { kind: "gallery" })}>{t.nav_gallery} <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-[1.65fr_1fr_1fr] md:gap-6">
      {featured.map((id, index) => {
        const project = getProject(id)!;
        const copy = projects[id];
        return <Link key={id} className="group col-span-1 min-w-0 first:col-span-2 md:first:col-span-1" href={pagePath(locale, { kind: "project", id })}>
          <div className={`relative overflow-hidden bg-smoke/40 md:h-[min(30vw,378px)] ${index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"} md:aspect-auto`}>
            <Image src={project.image} alt={copy.gallery?.[0]?.alt || commissions(locale).props.alt} fill sizes={index === 0 ? "(min-width: 1280px) 528px, (min-width: 768px) 44vw, 100vw" : "(min-width: 1280px) 320px, (min-width: 768px) 27vw, 48vw"} className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" />
          </div>
          <h3 className="mt-3 flex justify-between gap-2 text-sm font-semibold leading-6 group-hover:text-bronze md:text-base">{copy.title}<span aria-hidden="true">↗</span></h3>
        </Link>;
      })}
    </div>
  </section>;
}

export function CompactMethods({ locale, t }: Props) {
  return <section id="methods" className="mt-10 border-t border-ink/15 pt-8 md:mt-12">
    <p className="eyebrow">{t.methods_eyebrow}</p>
    <div className="mt-3 flex flex-wrap items-end justify-between gap-4"><h2 className="font-display text-3xl md:text-4xl">{t.methods_title}</h2><Link className="text-link" href={pagePath(locale, { kind: "compare" })}>{t.compare_cta} ↗</Link></div>
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{methodIds.map((id, index) => {
      const copy = methodCopy(locale, id);
      return <Link key={id} href={pagePath(locale, { kind: "method", id })} className="group flex min-w-0 items-start gap-3 border border-ink/15 bg-white/50 p-4 transition hover:border-bronze hover:bg-white">
        <span className="pt-0.5 text-xs text-bronze" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1"><h3 className="text-base font-semibold leading-6 group-hover:text-bronze">{copy.title}</h3><p className="mt-1 text-xs leading-5 text-ink/65">{copy.costLabel}</p></div><span className="text-bronze" aria-hidden="true">↗</span>
      </Link>;
    })}</div>
    <p className="mt-4 max-w-4xl text-xs leading-6 text-ink/65">{t.cost_note}</p>
  </section>;
}
