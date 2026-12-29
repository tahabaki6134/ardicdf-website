export const locales = ["tr", "en", "de", "fr", "ru", "ar"] as const;
export type Locale = (typeof locales)[number];
export const localeNames: Record<Locale, string> = { tr: "Türkçe", en: "English", de: "Deutsch", fr: "Français", ru: "Русский", ar: "العربية" };
export const domestic = process.env.NEXT_PUBLIC_ARDIC_DOMESTIC === "1";
export const internationalOrigin = "https://www.ardicdf.com";
export const domesticOrigin = "https://www.ardicdf.com.tr";
export const siteOrigin = domestic ? domesticOrigin : internationalOrigin;
export function isLocale(value: unknown): value is Locale { return typeof value === "string" && (locales as readonly string[]).includes(value); }
export function direction(locale: Locale) { return locale === "ar" ? "rtl" : "ltr"; }
export function prefix(locale: Locale) { return domestic && locale === "tr" ? "" : `/${locale}`; }
export function homePath(locale: Locale) { return prefix(locale) || "/"; }
