import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pagePath } from "@/lib/i18n/routes";
import { commissions } from "@/lib/i18n/commissions";
import { printerFleet } from "@/lib/i18n/equipment";

export function ProductionCapacity({ locale, t, section }: {
  locale: Locale; t: Dictionary; section?: "printing" | "cnc"
}) {
  const c = commissions(locale);
  const machines = [[c.lathe, "Ø150 × 150"], [c.router, "200 × 125 × 30"], [c.triple, "100 × 200 × 10"]];
  const total = printerFleet.reduce((sum, machine) => sum + machine.count, 0);
  return <section className="mt-10 border-y border-ink/20 py-8" aria-label={t.capacity_eyebrow}>
    <p className="eyebrow">{t.capacity_eyebrow}</p>
    <div className={section ? "" : "grid gap-x-12 gap-y-6 lg:grid-cols-2"}>
      {section !== "cnc" && <div className="min-w-0">
        <h2 id="printing-capacity" className="mt-3 font-display text-3xl md:text-4xl">{c.inventory} <span className="text-bronze">({total})</span></h2>
        <dl className="mt-5">
          {printerFleet.map(machine => <div key={machine.name} className="flex items-baseline justify-between gap-3 border-t border-ink/15 py-3">
            <dt className="min-w-0 text-base font-semibold">{machine.name || t.capacity_large}
              {machine.size && <span className="mt-1 block text-sm font-normal text-ink/75">{machine.name && c.bed + " · "}<bdi dir="ltr">{machine.size} {t.unit_cm}</bdi></span>}
            </dt>
            <dd className="font-display text-2xl tabular-nums"><span className="sr-only">{c.count} </span>{machine.count}</dd>
          </div>)}
        </dl>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-ink/75">{t.capacity_note}</p>
        <Link className="text-link mt-4 inline-block" href={pagePath(locale, { kind: "contact" }) + "?method=printing#brief"}>{t.capacity_cta} ↗</Link>
      </div>}
      {section !== "printing" && <div className="min-w-0">
        <h2 id="cnc-capacity" className="mt-3 font-display text-3xl md:text-4xl">{c.machining}</h2>
        <dl className="mt-5">{machines.map(([label, size]) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-ink/15 py-3">
          <dt className="font-semibold">{label}</dt><dd className="text-lg"><bdi dir="ltr">{size} {t.unit_cm}</bdi></dd>
        </div>)}</dl>
        <h3 className="mt-4 font-display text-2xl">{c.finish}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-ink/75">{c.finishText}</p>
        <Link className="text-link mt-4 inline-block" href={pagePath(locale, { kind: "contact" }) + "?method=cnc#brief"}>{t.nav_contact} ↗</Link>
      </div>}
    </div>
    {section && <Link className="text-link mt-5 inline-block" href={pagePath(locale,{ kind: "workshop" })}>{t.nav_workshop} ↗</Link>}
  </section>;
}
