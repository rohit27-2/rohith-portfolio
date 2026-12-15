# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** One-page portfolio for Gaddam Rohith (Data Engineer, HSBC) aimed at global employers, switchable between English, German and Spanish, with an original illustrated SVG character and a "Contact me" email button.

**Architecture:** Next.js App Router, statically exported (`output: "export"`). One client component tree reads a locale from React state (persisted per viewer in localStorage, wrapped in try/catch) and pulls copy from three typed dictionaries. No i18n library.

**Tech Stack:** Next.js 15, React 19, TypeScript, plain CSS (CSS variables, light + dark).

**Spec:** Approved short design in chat (2026-12-11).

## Global Constraints
- Degree: B.Tech, Computer Science and Engineering, Anurag University, 2021–2025.
- Languages: en, de, es only. `de` and `es` must carry every key `en` has.
- Contact: `mailto:rohithgaddam.work@gmail.com`, plus a copy-email fallback.
- Palette: paper #EEF2EF, ink #18222E, pipeline blue #2F5FD0, amber #E9A23B, sage #5F7D6A.
- Type: Bricolage Grotesque (display), IBM Plex Sans (body).
- ElitCeler internship omitted. No invented metrics.

## Review Focus
- Missing translation key in de/es → render falls back to English, never "undefined".
- No mail client installed → copy-email fallback works and confirms "Copied".
- Long German strings → no horizontal overflow at 375px.
- prefers-reduced-motion → character and pipeline stop animating.
- localStorage unavailable → page still renders in English.

### Task 1: Dictionaries + completeness test
Files: `lib/i18n.ts`, `scripts/check-i18n.mjs`. Test: every key path in `en` exists and is non-empty in `de` and `es`. Run `npm run check:i18n` → "i18n OK".

### Task 2: Character + pipeline hero
Files: `components/Character.tsx` (props `{ locale, waveKey }`), `components/Hero.tsx`.

### Task 3: Sections + language switcher + contact
Files: `components/Portfolio.tsx`, `components/LanguageSwitcher.tsx`, `components/ContactButton.tsx`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`.

### Task 4: Build + verify
Run `npm run build` → `out/index.html`. Screenshot at 1280px and 375px in en/de/es.
