# Gaddam Rohith — portfolio

Next.js 15 site built on the Marginalia portfolio template (MIT, Kedhareswer Naidu,
https://kedhar.pages.dev), adapted for a data engineer and translated into English,
German and Spanish. Needs `gsap` (installed by `npm install`).

## Run it
```bash
npm install
npm run dev          # http://localhost:3000
npm run check:i18n   # confirms German and Spanish have every English key
npm run build        # static site in ./out
```

## Deploy
- Vercel: import the repo; no settings needed.
- Any static host (for rohithgaddam.me): upload the contents of `out/`.

## Edit content
- All words: `messages/en.json`, `messages/de.json`, `messages/es.json`.
  Change English first, then the same key in the other two, and run `npm run check:i18n`.
  In `bio` and project `summary`, `*phrase*` gets a pen underline and `[phrase]` a pen oval.
- Links, tool colours, project accents, fact doodles: top of `components/Portfolio.tsx`.
- Avatar and project artwork: `lib/art.ts`.
- To show spoken languages or a book stack, fill `languages` / `books` in `components/Portfolio.tsx`
  (props are documented in `docs/vendor/marginalia-README.md`).

## Changes to the template
`components/ui/marginalia-portfolio-template.tsx` adds a `labels` prop so its fixed words can be
translated, and drops the placeholder star rating and goal percentage from the phone mock-ups.
