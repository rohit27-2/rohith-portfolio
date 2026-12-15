import en from "../messages/en.json";
import de from "../messages/de.json";
import es from "../messages/es.json";

export type Dict = typeof en;
export const LOCALES = ["en", "de", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
};

// Fill any gap in a translation with the English text, so a missing key never shows "undefined".
function withFallback<T>(base: T, other: unknown): T {
  if (typeof base === "string") return (typeof other === "string" && other.trim() ? other : base) as T;
  if (Array.isArray(base)) {
    const arr = Array.isArray(other) ? other : [];
    return base.map((v, i) => withFallback(v, arr[i])) as T;
  }
  const out = {} as Record<string, unknown>;
  for (const key of Object.keys(base as object)) {
    out[key] = withFallback((base as Record<string, unknown>)[key], (other as Record<string, unknown> | undefined)?.[key]);
  }
  return out as T;
}

const DICTS: Record<Locale, Dict> = {
  en,
  de: withFallback(en, de),
  es: withFallback(en, es),
};

export const getDict = (locale: Locale): Dict => DICTS[locale];

export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (LOCALES as readonly string[]).includes(v);

export const EMAIL = "rohithgaddam.work@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/rohith-gaddam/";
