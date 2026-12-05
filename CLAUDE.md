# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev         # dev server at http://localhost:3000
npm run build       # production build
npm run start       # serve production build
npm run lint        # next lint
npm run type-check  # tsc --noEmit
```

There is no test suite. Verify changes with `npm run type-check` and `npm run build`.

## Git rules (strict)

**Never run `git commit` or `git push` unless the owner explicitly asks for it in the current request.** Approval is per-action and never carries over from an earlier instruction. Finish the work, verify it, report it, and leave the working tree dirty until told otherwise. Feature work goes to the `dev` branch, never directly to `main`.

## Architecture

Single-page portfolio site for Aqeel Ahmad: Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion. Builds statically, deploys to Vercel, no required env vars.

### Content-as-data pattern (the core idea)

All site content lives in typed files under `data/` — one file per section (personal, projects, experience, skills, testimonials, etc.), with all shared types in `data/types.ts`. Section components in `components/sections/` import their data file and render it; content edits should touch only `data/`, never components. `app/page.tsx` composes all sections in order.

Sections auto-hide when their data array is empty (e.g. `Process` and `Faq` return `null`, and the quote grid inside `Trust` disappears while `data/testimonials.ts` is empty), so an empty data file removes the block without any component change.

### Booking flow

The "Book a Discovery Call" feature spans several layers:

- `components/BookingProvider.tsx` — client context mounted in `app/layout.tsx`; any component calls `useBooking().open()` to show `BookingDialog`.
- `lib/booking.ts` — shared logic: time slots, .ics generation, mailto fallback, human-readable slot formatting. Times are hardcoded to PKT (UTC+5 / Asia/Karachi).
- `app/api/book/route.ts` — POST endpoint. If `RESEND_API_KEY` is set at deploy time it emails both parties via Resend (with .ics attachment); without the key it still returns `ok: true` and the client falls back to a pre-filled mailto link. Email failures soft-fail by design — don't turn them into hard errors.
- `app/api/book/ics/route.ts` — GET endpoint serving a downloadable .ics for a slot.

### Design system — "The Release Manifest"

The visual identity treats the portfolio as a shipping document: projects are a release ledger with IDs (`R-028` → `R-001`, count = number of entries in `data/projects.ts`), experience is a changelog, skills are a spec sheet, and the hero features a release-manifest card. The current look is the green v6 design (ported 2026-12-05).

- **Color:** light only. Paper background, deep green ink and one signal green (`--primary`; `--accent` is intentionally the same value) used semantically: status dots, stamps, CTAs, active states. The fixed surfaces live in `tailwind.config.ts` as plain hex colors: `tint` and `chip` (pale section and chip fills), `ink2` (body text), `accent-deep` / `accent-light`, `amber` (the featured star only) and the `deep` family (`deep`, `deep-2`, `deep-fg`, `deep-muted`, `deep-line`) for the dark surfaces. No gradients, no glows.
- **Dark surfaces are sections, not a theme.** Proof of shipping, the footer, the "Most booked" price card, the "What you get" card, the certifications panel and the open FAQ item are always dark; everything else is always light. There is no theme toggle: `ThemeProvider` is pinned with `forcedTheme="light"` and `globals.css` has no `.dark` block. Do not reintroduce one without a design for it.
- **Layout:** `.wrap` (1280px column with fluid side padding) and `.section-y` (fluid vertical padding) in `globals.css` replace Tailwind's `container` on the home page. Alternating sections sit on `bg-tint`.
- **Type:** Bricolage Grotesque (`font-heading`, display), Hanken Grotesk (`font-sans`, body), JetBrains Mono (`font-mono`, the "manifest voice" for dates/IDs/labels — use the `.label-mono` utility in `globals.css`). Sizes follow the design's `clamp()` values as Tailwind arbitrary values.
- **tailwind-merge gotcha:** inside `cn()`, a `leading-*` class must come after a conditional `text-[size]` class, or tailwind-merge drops it (font-size utilities may set line-height).
- Structural devices must encode real data (counts, dates, release IDs), never decoration. Filter counts, "N in ledger" and the `R-0xx · Next release` label are all derived from `data/projects.ts`; the Mobile / Web / Open source type comes from `releaseType()` (stack-derived), not a hand-kept list. Square markers (`h-1.5 w-1.5 bg-primary`) are the list-bullet idiom.
- **Product visuals are abstract mocks** (`components/work/Mocks.tsx`), not screenshots, because of the client-name policy below. A project with an `image` shows that instead.
- **Copy style (owner requirement):** no dashes as punctuation between words (use commas, colons or periods; hyphenated compounds like "full-stack" are fine) and no contractions ("I am", not "I'm") in any user-visible copy.
- **Verified numbers:** store figures (100K+ downloads, 4.9 from 5,800+ reviews, 10K+ VPN downloads, 12 apps live on Google Play) were rechecked on 2026-12-05. The aggregate is always worded "20+ products shipped across mobile and web", never "20+ apps".

### Page structure

Home page order (see `app/page.tsx`): Hero → release ticker → What I ship → 01 Selected work + ledger (`#releases`, `#ledger`) → 02 Engagements (`#services`) → 03 How it works (`#process`) → 04 Proof of shipping (`#proof`) → 05 Proof you can check (`#trust`) → 06 Profile (`#profile`) → 07 Stack (`#stack`) → 08 Changelog (`#changelog`, ends with the education line) → 09 FAQ (`#faq`) → Contact (`#contact`) → footer. `data/nav.ts` ids must match these section ids.

- The hero Mobile / Frontend switch is local state: it swaps headline, intro, CV link and manifest rows. `/mobile` and `/frontend` remain separate landing pages.
- `Projects` owns the ledger filter and the case study dialog. Other sections reach it through window events in `lib/ledger.ts` (`showLedger(filter)`, `openRelease(slug)`), used by `WhatIShip` and the Google Play proof card.
- Featured cards come from `featuredSlugs` in `data/projects.ts`; the card's result line is the project's `result` field (falls back to `impacts[0]`).
- `Disclosure` (grid-rows collapse, content stays in the DOM, `inert` while closed) backs "Read more", "Show full stack" and "Show N more". Its labels are plain nodes so server components can use it.
- `Trust` shows `data/proof.ts` cards and `data/certificates.ts`; client quotes render there once `data/testimonials.ts` has real entries (never placeholders).
- `MobileBookBar` is the phone-only fixed booking bar: visible after the hero, hidden over Contact. The footer adds bottom padding below `md` to clear it.
- `lib/brand.ts` picks the mono line under the name: the site's own domain once `siteUrl` is a custom domain, a role line while it is a `vercel.app` host.

### Search pages and SEO

Beyond the home page the site has search landing pages, all static and all in `app/sitemap.ts`:

- `/services` (hub), `/services/<slug>` (six services) and `/hire/<slug>` (Gulf, Europe, North America). Content lives in `data/landings.ts` and renders through `components/pages/LandingView.tsx`. **Every claim there must already be backed by `data/projects.ts`, `data/achievements.ts` or `data/services.ts`**; these pages restate verified work for one search intent and never introduce new figures.
- `/work` (index) and `/work/<slug>` (one case study page per project, generated from `data/projects.ts`). The home page dialog stays; it links to the full page.
- `/mobile` and `/frontend` are the two broad hubs (`data/tracks.ts`, `components/TrackLanding.tsx`).
- Shared pieces for these pages are in `components/pages/` (`SubpageHeader`, `Breadcrumbs`, `parts.tsx`). `.hero-grid` is a decorative absolute layer, never a wrapper class.
- **Metadata goes through `pageMetadata()` in `lib/seo.ts`** so every page keeps the share image and Twitter card (a child `openGraph` replaces the parent one in Next.js). Titles stay within 60 characters and descriptions within 160, and both must be unique per page.
- **JSON-LD:** the root layout emits Person + WebSite (`StructuredData`); the home page adds ProfilePage, FAQPage and the priced OfferCatalog (`HomeStructuredData`); each subpage emits its own WebPage, Service or CreativeWork, BreadcrumbList and FAQPage via `components/JsonLd.tsx`. `AREA_SERVED` in `lib/seo.ts` lists the target countries.
- `app/llms.txt/route.ts` serves a plain-text site summary for AI assistants, `app/manifest.ts` the web manifest.
- New pages need an internal link (footer, `/services` or `/work`), or the audit flags them as orphans.
- Touch targets are at least 44px tall (`min-h-11`) and no text is below 11px. The hero intro paragraph is the LCP element and must not get an entrance animation.

### Animation & performance layer

- Section boundaries are crisp hairlines (`border-border`) or a surface change — no seam gradients.
- Above-the-fold entrances (hero, navbar) are **CSS-only** (`reveal-up`, `reveal-line`, `header-drop` in `app/globals.css`) so they paint before hydration. Below-fold sections use the server-rendered `Reveal` component (`data-reveal` + one `RevealObserver` IntersectionObserver) — not per-element framer-motion. `components/AnimatedSection.tsx` / `components/Motion.tsx` still exist but are unused by sections.
- `RevealObserver` queries `[data-reveal]` once on mount, so **lists that re-render (ledger rows, dialog body) must not use `Reveal`**: they use the `reveal-up` class with a key that changes, which replays the entrance on mount.
- **Motion vocabulary is mechanical/document-like** (printing, stamping, scanning, ticking) to match the manifest concept. Key pieces: `Reveal variant="group"` + `gr-*` child classes (rule draws, square stamps, title rises — used by SectionHeading, Process, Faq and Contact); the hero manifest card "prints" (row cascade + `bar-rise` barcode) with a `.scan-line` hover sweep and a subtle TiltCard; `ReleaseTicker` is a pure-CSS marquee of real releases on the green band (`.ticker`, duplicated content, hover-pause); ledger rows grow a green edge bar on hover; `TimelineFill` tracks scroll through the changelog. All of it collapses under `prefers-reduced-motion`.
- `RevealObserver` uses a near-zero threshold (0.01) on purpose: blocks taller than the viewport can never reach a fractional intersection threshold.
- `CountUp` server-renders the final value and only animates after it scrolls into view; it handles suffixes, thousands separators and decimals ("100K+", "2,000+", "4.9").
- Framer usage goes through `LazyMotion` (`components/MotionProvider.tsx`, non-strict): import `m` from framer-motion, not `motion`.
- Interaction primitives live in `components/motion/` (Magnetic, TiltCard, ScrollProgress, CountUp, TimelineFill, Reveal + RevealObserver). Magnetic and TiltCard are gated on fine pointer + `prefers-reduced-motion`. There is no custom cursor. Magnetic sets its own inline `display`, so put responsive `hidden` classes on a wrapper, not on Magnetic.
- Below-fold sections are wrapped in `.cv-auto` (`content-visibility: auto`) in `app/page.tsx`. Note `innerText` excludes skipped content — use `textContent` when scripting checks.
- SEO: the canonical URL lives once in `data/personal.ts` (`siteUrl`) and feeds `lib/seo.ts`, `app/layout.tsx` metadata, `app/robots.ts`, `app/sitemap.ts` and all JSON-LD — change it there if the domain changes. The FAQ schema and the visible FAQ section both read `data/faq.ts`, and FAQ answers are intentionally keyword-carrying copy. `metaTitle`/`metaDescription` in `data/personal.ts` are the tuned search snippets. Search Console verification comes from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` at deploy time.

### Client-name policy

The web projects in `data/` describe real client work under **generic names**. The strings "Sarayi", "Khaleej", "SAK", and "Ozone" must never appear anywhere in this repo (code, comments, data, assets). Since 2026-11-18 (NDAs signed) the same applies to every real client or product name: Hansel, Almana, LuxMedica, Saray, Kinetic, Selara, Pikes Sales, Amala, Sandseeker, MyDreamGov, BrainApp, iHide, Pangea, Virtual World, Trusted Air, CourtPro and Blackstone. Use generic titles and descriptions (for example "FinTech Gifting App"). The employer name Pikes Soft and Aqeel's own open source packages may stay. Verify with:
`grep -rniE "sarayi|khaleej|ozone|hansel|almana|luxmedica|saray|kinetic|selara|amala|sandseeker|mydreamgov|brainapp|ihide|pangea|virtual world|trusted air|courtpro|blackstone" app components data lib public` and `grep -rn "SAK" app components data lib`.

### Other structure notes

- `components/ui/` holds shadcn primitives (button, card, dialog, badge); `components.json` is the shadcn config; `cn()` lives in `lib/utils.ts`. Path alias `@/*` maps to the repo root.
- `components/ThemeProvider.tsx` (next-themes) is kept but pinned to light; see the design system notes.
- `app/layout.tsx` derives all metadata from `data/personal.ts`.
- Experience bullets support `**Heading:** body` markdown-bold parsing.
- Static assets: project screenshots go in `public/images/projects/<slug>.png` and are referenced from `data/projects.ts`; the CV is `public/resume.pdf`.
