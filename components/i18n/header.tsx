"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localeNames, locales, type Locale } from "@/lib/i18n/locales";
import { pagePath, parsePublicPath, type Page } from "@/lib/i18n/routes";
import { languagePath } from "@/lib/i18n/navigation";
import type { Dictionary } from "@/lib/i18n/dictionary";
import { useProjectSelection } from "../project-selection-provider";

export function LocaleHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { selected } = useProjectSelection();
  const currentPage = parsePublicPath(pathname).page;
  useEffect(() => setOpen(false), [pathname]);
  function changeLanguage(next: Locale) {
    const source = new URL(window.location.href);
    window.location.assign(languagePath(source.pathname, next, source.searchParams, source.hash));
  }
  const nav: (Page & { label: string })[] = [{ kind: "works", label: t.nav_works }, { kind: "gallery", label: t.nav_gallery }, { kind: "project", id: "epoxy-wood-collection", label: t.nav_epoxy }, { kind: "services", label: t.nav_services }, { kind: "industries", label: t.nav_industries }, { kind: "planning", label: t.nav_planning }, { kind: "about", label: t.nav_about }];
  const links = nav.map(item => <Link onClick={() => setOpen(false)} key={item.id || item.kind} href={pagePath(locale, item)} aria-current={currentPage?.kind === item.kind && currentPage?.id === item.id ? "page" : (item.kind === "services" && ["method", "service"].includes(currentPage?.kind ?? "")) || (item.kind === "works" && ["project", "archive"].includes(currentPage?.kind ?? "")) || (item.kind === "industries" && currentPage?.kind === "industry") ? "location" : undefined} className="min-h-11 py-3 font-semibold text-ink/75 hover:text-bronze aria-[current=page]:text-bronze aria-[current=location]:text-bronze">{item.label}</Link>);
  return <header className="sticky top-0 z-50 border-b border-ink/15 bg-porcelain/95 backdrop-blur-xl" onKeyDown={e => { if (open && e.key === "Escape") { setOpen(false); document.getElementById("menu-toggle")?.focus(); } }}>
    <a href="#main-content" className="skip-link">{t.skip}</a>
    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2.5 md:px-8">
      <Link href={pagePath(locale, { kind: "home" })} aria-label={`ARDIÇ Design & Fabrication · ${t.nav_home}`} className="flex min-w-0 shrink-0 items-center gap-2" dir="ltr"><Image src="/logo-symbol.svg" alt="" width={48} height={48} priority className="h-9 w-9 md:h-12 md:w-12" /><span><span className="brand-name block font-display text-2xl leading-none tracking-[0.12em] md:text-3xl">ARDIÇ</span><span className="mt-1 block text-[9px] text-ink/70 md:text-xs">Design & Fabrication</span></span></Link>
      <nav aria-label={t.menu} className="hidden items-center gap-4 text-sm xl:flex 2xl:gap-5">{links}</nav>
      <div className="flex min-w-0 items-center gap-2 md:gap-3">
        <label className="sr-only" htmlFor="site-language">{t.language}</label><select id="site-language" value={locale} onChange={e => changeLanguage(e.target.value as Locale)} className="language-select min-h-11 max-w-28 border border-ink/20 bg-transparent px-2 text-sm font-semibold" aria-label={t.language}>{locales.map(l => <option key={l} value={l} lang={l}>{localeNames[l]}</option>)}</select>
        {selected.length > 0 && <Link href={pagePath(locale, { kind: "selection" })} className="hidden text-sm font-semibold 2xl:block">{t.nav_selection} ({selected.length})</Link>}
        <Link href={pagePath(locale, { kind: "contact" })} className="button-primary hidden text-sm lg:inline-flex">{t.nav_contact}</Link>
        <button id="menu-toggle" type="button" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} onClick={() => setOpen(!open)} className="min-h-11 shrink-0 border border-ink/25 px-3 text-sm font-semibold xl:hidden">{open ? t.close : t.menu}</button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" onClick={e => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} aria-label={t.menu} className="grid max-h-[75dvh] overflow-y-auto border-t border-ink/15 px-5 py-4 xl:hidden">{links}<Link className="py-3 font-semibold" href={pagePath(locale, { kind: "selection" })}>{t.nav_selection} ({selected.length})</Link><Link className="button-primary mt-3 justify-self-start" href={pagePath(locale, { kind: "contact" })}>{t.nav_contact}</Link></nav>}
  </header>;
}
