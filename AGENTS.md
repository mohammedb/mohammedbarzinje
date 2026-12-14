# AGENTS.md

This file provides guidance to Codex and other AI coding agents when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server
```

## Architecture

Mohammed Barzinje's portfolio and recruiter landing page uses Next.js 16 (App Router), React 19, and Tailwind CSS 4. The product launch starts with his portrait. A dial connects the selected role to a featured project, its date in the changelog and a hiring summary. See `design/DIRECTION.md` for the visual decisions and `design/ownership.json` for exclusive file scopes.

### Project structure

- `app/layout.tsx` owns metadata, the three fonts, and the pre-paint scripts for role selection and cookie choices. `MotionProvider` contains `SmoothScroll`, `ScrollProgress`, the in-flow `CookieBanner`, the route and `Toaster`.
- `app/page.tsx` is a server component. Its one JSON-LD graph covers Person, founded Organizations, ProfilePage, WebSite and FAQPage.
- `app/case-studies/` includes the index and static `[slug]` pages. The separate Norwegian service page under `app/nettside/` keeps its light theme and noindex metadata.
- `app/opengraph-image.tsx` draws a 1200x630 share card from the real portrait print and build-time font subsets with a next/og fallback. The icon routes reuse `BrandMark` through `IconPlate`.
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` and `app/llms.txt/route.ts` read site data from `lib/`.
- `components/ui/` contains `navbar`, `hero`, `highlights`, `lineup`, `changelog`, `specs`, `faq`, `contact` and `footer` in page order. The portrait and project artwork live in `portrait`, `logo-stage`, `brand-mark` and `art/`. The organization dates drive `sections/career-dial`.
- `action-dock` places the quick CV action in the fixed header as the cover actions leave. The native mobile dialog also offers the role selector and contact actions. `toast` exports `toast()` and `copyText()` for clipboard feedback, including inside the open dialog.
- `lib/profile.ts` is the single source of truth for the profile, configurations, highlights, products, releases, specs, clients and FAQ. Visible copy and JSON-LD share this data. Use `SITE_URL` for all absolute site URLs. Vercel redirects the bare domain to www.
- `lib/seo.ts` exports `siteConfig`, `sharedOpenGraph` and `shareCard`. `lib/case-studies.ts` holds content, art keys, `metaTitle`, `metaDescription` and `published`/`updated` dates. `lib/utils.ts` exports `cn()` (clsx + tailwind-merge).
- `public/Resume.pdf` - The CV behind every "Download CV" button (saved as `Mohammed-Barzinje-CV.pdf`). Built with LuaLaTeX from the latest English PM CV in the ai-job-search project (`Z:\Web Projects\ai-job-search\applications\`), with the phone number removed for the public copy.
- `public/meg2.png` is the original portrait. `public/art/` holds its optimized copy and mask, detail photos, illustrations and product crops. Keep his likeness real and the products authentic. See `design/ARTWORK.md` for sources. `public/projects/` holds the 1600x1000 website screenshots. The client strip renders `public/logos/` in black on warm paper.

### Configurations and tailored links

- `lib/config.ts` defines `pm` (Senior PM, default), `lead` (Product Lead) and `ai` (AI product). The inline `configBootScript` reads `?for=` and sets `<html data-config>` before first paint.
- Render all variants as `.variant[data-variant~=id]` siblings in a `.stack` grid. CSS reserves space for the longest one and makes only the active variant visible. This keeps first paint independent of hydration.
- `lib/hooks/use-config.ts` reads the attribute with `useSyncExternalStore`. `setConfig()` updates the attribute and the URL via `history.replaceState`, then dispatches `configchange`. Back and forward restore the role from the URL. The root layout persists across case-study navigation.
- `configurations` and `highlights` supply tailored copy. Match a product and its release to each role with `featuredFor`. The selected product gets the spread and its gallery item is hidden. Keep gallery DOM order aligned with visual order in all three roles.
- The role controls above highlights and in the menu share a radio-group implementation. Arrow keys, Home and End change selection. The hiring summary follows the featured work. `hiringSummary()` includes the contact details and the matching canonical profile link.

### Motion and navigation

- The cover uses CSS animation before hydration. Below the fold `Reveal` observes entry once, then `app/styles/motion.css` animates the content and artwork. The server HTML stays readable before JavaScript loads.
- `MotionProvider` requests `reducedMotion="user"`. The reduced-motion rules in `motion.css` disable animation, transitions and smooth scrolling. Keep the final composition complete at rest.
- Lenis runs only on larger fine-pointer screens without reduced motion. Its anchor offset reads the header height. Native scrolling uses `scroll-padding-top: var(--header)` (4rem or 4.75rem).
- Use plain `<a href="#id">` links on the homepage. From another route use `ProfileLink` in `components/ui/nav/` to retain a tailored role. See `SectionLink` in `navbar.tsx`.

### SEO

- Next.js replaces the root `openGraph` with a page's own instead of merging them. A page that sets `openGraph` spreads `sharedOpenGraph` into it, and adds `shareCard` when it has no image of its own. Pages leave `twitter` alone. The root sets the card and handle, and Next.js copies title, description and image from `openGraph`.
- The title template adds " | Mohammed Barzinje" (20 characters), so page titles stay at 40 characters or fewer. Descriptions run about 150 characters, in the third person.
- The sitemap's `lastmod` reads `PROFILE_UPDATED` in `lib/profile.ts` (homepage) and each case study's `updated`. Bump them when that copy changes. Never use the build time.
- `robots.ts` must not disallow `/_next/`. Googlebot needs the CSS, JS, fonts and images to render pages.

### Design system

- `app/globals.css` is the director's entry point. It imports Tailwind and the partials under `app/styles/`, maps `@theme inline` utilities, and owns the shared grid and variant rules. The director also owns `app/page.tsx`. Type owns `app/layout.tsx`.
- `color.css` defines carbon canvas (#101110), warm ink (#f6f6ef), lime (#ccfa50), and the local `.paper` and `.highlighter` overrides. Use `ink`, `ink-soft` or `muted` for text. Reserve `faint` for decoration. Keep viewport and manifest colors in sync.
- `type.css` sets Geist for display and reading, Geist Mono for labels and dates, and Instrument Serif italic for the signature phrases. Reuse `.chapter-title`, `.subhead`, `.intro`, `.note`, `.label`, `.date` and `.folio`.
- `.wrap` shares the outer edge up to 88rem. `.columns` defines 12 tracks. Use `--gutter`, `--chapter-space` and `--corner` for the shared rhythm and small image radius.
- `controls.css` owns `.btn` (primary, dark, ghost, small), `.text-link`, disclosure panels, focus styling, notices and cookies. `imagery.css` owns the artwork, rotating dial and annotation leader. `motion.css` owns the animation and easing tokens.
- `hero.css`, `nav.css`, `sections.css`, `cases.css` and `footer.css` own the corresponding layouts, including their local breakpoints. Check each at desktop, tablet and phone sizes and with reduced motion, keyboard and touch.

### Copy rules

- No em or en dashes in visible copy (write "2023-24", "27-1").
- American spelling ("personalized").
- The FAQ section and the FAQPage JSON-LD both render `faqs` from `lib/profile.ts`, so edit it there.
- Facts (titles, dates, education, languages, venture status) must match the CV and the candidate profile in the ai-job-search project (`.claude/skills/job-application-assistant/01-candidate-profile.md` there). It records corrections including no bachelor's degree, no Scrum or sprint experience, and ReddMaten never launched.
- Enkelt.ai is now Orgside (https://orgside.com; enkelt.ai redirects there). Use Orgside in all copy, links and structured data. Only the CV PDF still says Enkelt.ai until it is rebuilt.

### Path Aliases

`@/*` maps to project root (configured in `tsconfig.json`)
