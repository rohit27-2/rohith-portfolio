// Fails if German or Spanish is missing any key (or array item) English has, or has an empty string.
import { readFileSync } from "node:fs";

const load = (l) => JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const en = load("en");
const problems = [];

function walk(ref, other, path, locale) {
  if (typeof ref === "string") {
    if (typeof other !== "string" || other.trim() === "") problems.push(`${locale}: ${path} missing or empty`);
    return;
  }
  if (Array.isArray(ref)) {
    if (!Array.isArray(other) || other.length !== ref.length) {
      problems.push(`${locale}: ${path} should have ${ref.length} items`);
      return;
    }
    ref.forEach((v, i) => walk(v, other[i], `${path}[${i}]`, locale));
    return;
  }
  for (const key of Object.keys(ref)) walk(ref[key], other?.[key], path ? `${path}.${key}` : key, locale);
}

for (const locale of ["de", "es"]) walk(en, load(locale), "", locale);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("i18n OK");
