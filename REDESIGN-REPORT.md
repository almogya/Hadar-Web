# HY Law Offices — Redesign report ("Floating Digital Authority")

**Branch:** `redesign/floating-authority` (local only). Nothing is committed, pushed, published or deployed.
**Date:** 2026-12-13

---

## 1. Summary

The whole site (167 static pages, Hebrew and English) was redesigned on the existing stack (React 18, Vite, Tailwind, vite-react-ssg). No new dependencies were added.

- **Concept:** dark "stage" sections (hero, footer, page headers, CTAs) with floating glass panels, layered depth, soft atmospheric light, editorial serif typography and a single accent colour.
- **Signature object, "The Folio":** a stack of four floating glass sheets built in CSS 3D (dot grid → network → document with § → lit top sheet with the HY monogram). It tilts with the pointer, floats gently, pauses when off-screen and mirrors in RTL. No WebGL, no images, no robots, no scales or gavels. On practice-area pages the top sheet carries that area's own line glyph.
- **Native RTL:** Hebrew is typeset in Heebo throughout (headings and text), in line with the sans-serif Hebrew used by the large Israeli firms. Layouts use logical properties (start/end), so RTL is native rather than mirrored.

## 2. How to preview (local only)

| What | Address |
|---|---|
| Dev server (live reload) | http://localhost:3000/he and http://localhost:3000/en |
| Production build | http://localhost:4173/he/ (locally, use a trailing `/`; see §6) |

To start them again in PowerShell:

```powershell
$env:Path = "$env:USERPROFILE\tools\node;$env:Path"; npm run dev
```

```powershell
$env:Path = "$env:USERPROFILE\tools\node;$env:Path"; npm run build; npx vite preview --port 4173
```

## 3. Design system

| Token | Night (default) | Paper (light) |
|---|---|---|
| Background | near-black `hsl(225 9% 5%)` | warm off-white `hsl(42 24% 94%)` |
| Text | warm white `hsl(40 22% 91%)` | ink `hsl(225 10% 8%)` |
| Accent (only one) | Signal Lime `#D2EF5F` | deep olive `#4A6100` (for contrast on light) |
| Support | graphite, muted silver | graphite, muted silver |

- **Fonts** (all on Google Fonts under the SIL Open Font License, free for commercial use): Instrument Serif (Latin display), Heebo (all Hebrew), IBM Plex Sans Hebrew (Latin text), IBM Plex Mono (indexes and labels).
- **Components** (in `src/index.css`): `.panel`, `.panel-glass`, `.panel-float` (hover lift + accent hairline), `.btn-primary/.btn-ghost`, `.eyebrow` with index numbers, `.chip`, `.field`, `.link-rule`, `.prose-hy` (long-form reading), `.display-xl/.display-l`, `.theme-night` (keeps a section dark in both themes).
- **Motion:** scroll reveals via IntersectionObserver, staggered entrances, magnetic primary CTA (fine pointers only), Folio tilt. All of it is off under `prefers-reduced-motion`. There is no scroll hijacking, and a fallback guarantees content is never left hidden.
- **New files:** `src/components/hy/` (Folio, AreaGlyph, SectionHeader, ReadingProgress, Wordmark, RichText, ArticleFrame), `src/hooks/use-reveal.ts`, `src/hooks/use-magnetic.ts`.

## 4. Pages

| Page | What changed |
|---|---|
| Home | Editorial hero + Folio, credentials rail, reviews ticker (pause kept), 9 practice cards with glyphs, approach, process, audiences, about teaser, insights, testimonials, FAQ, contact with lead form. Mobile sticky CTA kept. |
| Practice areas hub | Stage header with glyph index; editorial numbered list. |
| 10 practice-area pages | Shared template: breadcrumb, area number, compact Folio with the area glyph, sticky contact/related rail, CTA, "more areas" chips. Existing page text renders inside `.prose-hy` unchanged. |
| Insights hub | Featured guides (one lead + two), filter chips, article grid, accessible preview dialog. |
| Articles (60 pillar + 2 custom) | Shared `ArticleFrame`: reading-progress bar, byline (author → About), last-reviewed/date, reading time, table of contents (desktop), numbered checklist, pitfalls, FAQ, "Further reading" and numbered "Useful links" (sources), author card, discreet CTA, related articles by category. |
| About, Contact, Fee calculator, Thank-you, 404, language selector, legal pages | Restyled to the same system. All text, forms and logic unchanged. |

## 5. Changed files

Modified (33): `index.html`, `tailwind.config.ts`, `src/index.css`, `src/App.tsx`, `src/i18n/translations/he.ts` (one link, see §8), components `AccessibilityMenu`, `ArticleCTA`, `CookieBanner`, `FloatingContact`, `Footer`, `Layout`, `LeadForm`, `Navbar`, `PracticeAreaLayout`, `ScrollToTop`, `ThemeToggle`, pages `Index`, `About`, `Accessibility`, `Contact`, `Disclaimer`, `FeeCalculator`, `Insights`, `LanguageSelector`, `NotFound`, `PracticeAreas`, `PrivacyPolicy`, `Terms`, `ThankYou`, `insights/AiIpArticle`, `insights/PillarArticle`, `insights/PrivacyAmendment13Article`, `practice-areas/Trademarks`.

New: `src/components/hy/*` (7 files), `src/hooks/use-reveal.ts`, `src/hooks/use-magnetic.ts`, this report.

`.claude/launch.json` (local preview config) is excluded from git through `.git/info/exclude`.

## 6. QA results

| Check | Result |
|---|---|
| TypeScript (`tsc -p tsconfig.app.json`) | **0 errors.** Before: 4 errors in PillarArticle, plus 2 latent errors in About. |
| Production build | Passes, **167 pages** (same set as before). |
| SEO metadata, all 167 pages vs. a build of `main` (after merging main's Dec 11–12 SEO fixes) | **0 differences** in `<title>`, meta description, canonical, hreflang (incl. x-default), robots, og:title, og:description and JSON-LD types. Exactly **one H1** per page. |
| Internal links in the built HTML | 172 unique links, **0 broken**. URLs and sitemap unchanged. |
| Hydration (SSG → React) | Clean when URLs have the production shape. Note: locally, `vite preview` serves the root page for `/en/about` without a trailing slash, which causes React errors #418/#423. The **original build shows the same errors** under the same server. Vercel serves the right file (`cleanUrls`), so production is unaffected. |
| Console (dev server) | No errors. The 404 page intentionally logs `console.error` (pre-existing). |
| Contrast (WCAG) | Night: text 16.2:1, secondary 7.4:1, accent 15.2:1. Paper: text 16.4:1, secondary 6.7:1, accent 6.2:1. All pass AA. |
| Keyboard | Skip link first; visible accent focus ring; mobile menu is a modal dialog (focus moves in, Escape closes, focus returns); insights preview dialog has Escape + focus handling; filters use `aria-pressed`. |
| Reduced motion | Reveals, Folio float, ticker and magnetic effect are all disabled; the ticker becomes scrollable. |
| Mobile 375 px | No horizontal overflow. The floating WhatsApp and accessibility buttons sit above the sticky CTA. |
| Light (Paper) theme | Checked on the practice-area and article templates. |

**Not tested:** Lighthouse/Core Web Vitals on a real deployment (needs a Vercel preview, which needs your approval); iOS Safari and real devices (`backdrop-filter`, 3D transforms); real form submissions (EmailJS would send real emails).

## 7. Performance

| Asset | Before | After |
|---|---|---|
| Images emitted by the build | 1,979 KB (5 files) | **262 KB** (2 files) |
| Images on the home page | hero photos + 1.4 MB `logo.png` (~1.7 MB) | **one lazy-loaded 90 KB photo** (the hero is now text + CSS) |
| Main JS chunk | 1,377 KB | 1,398 KB (+1.5%) |
| CSS | 78.6 KB | 97.4 KB (~19 KB gzipped) |
| Fonts | Playfair + Heebo via CSS `@import` (render-blocking chain) | 4 families via `<link>` with preconnect and `display=swap` |

The hero headline is now the LCP element (text), not a photo. The signature object is pure CSS and pauses off-screen.

**Biggest remaining issue (pre-existing):** both full translation files, including every article body, ship in the main JS chunk on every page (about 1.4 MB, 385 KB gzipped). Splitting translations per language and lazy-loading article bodies would be the largest Core Web Vitals win. It is a structural change, so it is not part of this redesign. Large unused images also remain in `src/assets` (e.g. `hero-trademark-shield.png` 1.9 MB, `logo.png` 1.4 MB). They are no longer bundled.

## 8. Content fixes made (no legal text was rewritten or deleted)

1. **Broken featured link (Hebrew home):** the card "אקו״ם והפרת זכויות יוצרים בישראל" pointed to `/insights/ai-copyright-israel`. It now points to its own article, `/insights/acum-copyright-infringement`.
2. **English articles showed a Hebrew FAQ heading** ("שאלות ותשובות"). English pages now show "Questions & Answers".
3. **About page signature was empty:** the code read a field that does not exist (`about.name`), so the page rendered "— ". It now shows the founder's name.
4. **Article formatting:** bodies written with `**bold**` and `- ` bullets were displayed with literal asterisks. They now render as bold text and lists, with the text itself unchanged.

## 9. Needs your approval

1. **New hero copy.** Hebrew: "משפט. טכנולוגיה. העולם הדיגיטלי." / "ייעוץ וייצוג משפטי לעולם שהופך דיגיטלי יותר בכל יום." English: "Law. Technology. The digital world." / "Legal counsel for an increasingly digital world." The word "expertise" is avoided on purpose. The credentials rail repeats existing site claims: LL.M (University of Haifa); proceedings and negotiations with Google, Meta and Amazon; boutique firm in Givatayim. Please confirm accuracy and Bar-advertising suitability, including the use of company names.
2. **"Privacy" in the hero areas** (as the brief suggests). The site has **no Privacy practice page**, only the Amendment 13 article and a contact-form option. Either provide content for a new page or drop the word from the hero.
3. **Dark theme as default** (light theme still available through the toggle).
4. **Text wordmark "HY" instead of the raster logo** in the header and footer. The JSON-LD still references `logo.webp`.
5. **Pre-existing wording to review under Israel Bar advertising rules** (kept unchanged): footer tagline "מובילים במשפט / Leading in law"; About "במשרדים המובילים בשוק / At Top Law Firms"; Contact "✓ מענה מיידי" (Hebrew) vs. "Reply within 24 hours" (English). These are inconsistent, and "immediate reply" reads as a promise.
6. **Small interface labels added by the redesign** (section labels, "דקות קריאה / min read", "במאמר זה / In this article", "לפרופיל המלא", "פנייה מהירה", "לתחומי העיסוק", etc.). They are short UI microcopy, not legal content. They live in the components for now and could move into `he.ts`/`en.ts`.
7. **Language selector (`/`)** now shows Hebrew as the primary button.

## 10. Outstanding / suggested next steps

- Split translations and article bodies out of the main bundle (§7).
- Convert the two remaining photos to WebP/AVIF with responsive sizes; delete unused images from `src/assets`.
- Run Lighthouse on a Vercel *preview* deployment and test on iPhone/Safari (both need your go-ahead).
- Long practice pages (Internet Defamation, User Blocking, Copyright) use the shared prose styles; they could get more individual art direction.
- Commit the work to the local branch (not done; awaiting your OK). Do not push until you approve deployment.
