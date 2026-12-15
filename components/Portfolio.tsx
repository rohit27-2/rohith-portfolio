"use client";
import { useEffect, useState } from "react";
import MarginaliaPortfolioTemplate, { type MgnDoodle, type MgnLabels, type MgnProject, type MgnScreen } from "./ui/marginalia-portfolio-template";
import LanguageSwitcher from "./LanguageSwitcher";
import { EMAIL, LINKEDIN, getDict, isLocale, type Locale } from "../lib/i18n";
import { portrait, sceneSet } from "../lib/art";

const STORAGE_KEY = "portfolio.locale";

// Everything that doesn't change between languages.
const TOOLS = [
  { name: "IBM DataStage", mark: "DS", bg: "#0f62fe", fg: "#ffffff" },
  { name: "Apache Airflow", mark: "Af", bg: "#017cee", fg: "#ffffff" },
  { name: "Control-M", mark: "Cm", bg: "#242426", fg: "#ecebe7" },
  { name: "PySpark", mark: "Sp", bg: "#e25a1c", fg: "#ffffff" },
  { name: "BigQuery", mark: "BQ", bg: "#669df6", fg: "#0b1b3a" },
  { name: "Python", mark: "Py", bg: "#ffd43b", fg: "#1f3b57" },
];
const EDUCATION_FIXED = [
  { period: "2021 – 2025", circled: true },
  { period: "" },
  { period: "2025 –" },
];
const PROJECTS_FIXED: (Pick<MgnProject, "name" | "year" | "accent" | "href" | "images"> & { screens: MgnScreen[]; stat?: number })[] = [
  { name: "Pipelines", year: "2025", accent: "#3b4cc0", screens: ["feed", "cover", "detail"], images: sceneSet("pipeline", "#1e2756", "#7d84ef", "#c7ccf2") },
  { name: "Femica.AI", accent: "#b4477a", screens: ["detail", "cover", "feed"], href: "https://github.com/rohit27-2/Femica.ai", stat: 1000, images: sceneSet("chat", "#3a1d2c", "#e07aa9", "#f1d3e1") },
  { name: "Dash Bootcamp", accent: "#1f7a63", screens: ["stats", "cover", "detail"], href: "https://bootcamps.newbielearning.in", images: sceneSet("dashboard", "#123b31", "#5cc39e", "#cde8de") },
];
const FACT_DOODLES: MgnDoodle[] = ["camera", "music", "globe", "coffee", "book", "heart"];

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {}
  const nav = navigator.language.slice(0, 2);
  return isLocale(nav) ? nav : "en";
}

export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = getDict(locale);
  const p = t.profile;

  useEffect(() => {
    const l = initialLocale();
    if (l !== "en") setLocale(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
  }, [locale, t.meta.title]);

  function changeLocale(l: Locale) {
    setLocale(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  }

  const projects: MgnProject[] = PROJECTS_FIXED.map(({ stat, ...fixed }, i) => {
    const copy = p.projects[i] as (typeof p.projects)[number] & { challenge?: string; note?: string; statLabel?: string };
    return {
      ...fixed,
      tagline: copy.tagline,
      kind: copy.kind,
      summary: copy.summary,
      challenge: copy.challenge,
      note: copy.note,
      tag: copy.tag,
      stats: stat && copy.statLabel ? [{ value: stat, suffix: "+", label: copy.statLabel }] : undefined,
    };
  });

  return (
    <>
      {/* Remounting on a language change replays the cover and resets every pen mark to fit the new words. */}
      <MarginaliaPortfolioTemplate
        key={locale}
        name="Gaddam Rohith"
        role={p.role}
        year="2026"
        location={p.location}
        title={p.title}
        docLabel={p.docLabel}
        portrait={portrait}
        traits={p.traits}
        greeting={p.greeting}
        bio={p.bio}
        educationIntro={p.educationIntro}
        education={p.education.map((e, i) => ({ ...e, ...EDUCATION_FIXED[i] }))}
        cvUrl="https://rohithgaddam.me/"
        cvNote={p.cvNote}
        languages={[]}
        tools={TOOLS.map((tool, i) => ({ ...tool, note: p.tools[i] }))}
        toolNote={p.toolNote}
        skillsIntro={p.skillsIntro}
        skills={p.skills}
        books={[]}
        projectsNote={p.projectsNote}
        projects={projects}
        facts={p.facts.map((text, i) => ({ doodle: FACT_DOODLES[i], text }))}
        factsNote={p.factsNote}
        thanks={p.thanks}
        email={EMAIL}
        links={[
          { label: "LinkedIn", href: LINKEDIN },
          { label: "GitHub", href: "https://github.com/rohit27-2" },
        ]}
        letter={p.letter}
        signature="Rohith"
        labels={t.labels as unknown as MgnLabels}
      />

      <div className="dock" role="region" aria-label={t.ui.language}>
        <LanguageSwitcher locale={locale} label={t.ui.language} onChange={changeLocale} />
        <a className="dock-contact" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.ui.subject)}`}>
          {t.ui.contact}
        </a>
      </div>
    </>
  );
}
