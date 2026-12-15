"use client";
import { LOCALES, LOCALE_NAMES, type Locale } from "../lib/i18n";

export default function LanguageSwitcher({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (l: Locale) => void;
}) {
  return (
    <div className="lang" role="group" aria-label={label}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          className="lang-btn"
          aria-pressed={l === locale}
          title={LOCALE_NAMES[l]}
          onClick={() => onChange(l)}
        >
          <span aria-hidden="true">{l.toUpperCase()}</span>
          <span className="sr-only">{LOCALE_NAMES[l]}</span>
        </button>
      ))}
    </div>
  );
}
