# AGENT.md

Context for AI coding agents working in this repository.

## What this is

JavaScript México: a Spanish-language hub for JavaScript ecosystem news,
articles, projects, a CV, and a contact page. Built with Next.js App Router.

- Framework: Next.js 13.4 (App Router), React 18, TypeScript, Tailwind CSS 3.3
- Fonts (via `next/font/google`): Big Shoulders Display (`font-display`),
  Archivo (`font-body`), Literata (`font-serif`)
- Icons: `react-icons`
- News data: Currents API (`src/lib/noticias.ts`), read from
  `CURRENTS_API_KEY` in `.env.local`. Results are cached for 15 minutes
  (`revalidate = 900`, fetch tag `noticias`). A Hostinger cron job calls
  `/api/cron?key=CRON_SECRET` every 15 minutes, which runs `revalidateTag`.
  Nothing is stored: Currents forbids keeping permanent copies of articles.

## Commands

```bash
npm run dev     # local dev server on http://localhost:3000
npm run build   # production build (also calls the news API for static params)
npm run lint    # ESLint (next/core-web-vitals)
```

## Layout of the code

- `src/app/layout.tsx`: root layout. Loads fonts, the theme init script, the
  scroll-reveal observer, and Google Analytics.
- `src/app/page.tsx`: home.
- `src/app/<section>/layout.tsx`: each section wraps its pages in `SiteShell`.
  `noticias`, `articulos`, `blog`, `proyectos`, `contacto`, `cv`.
- `src/app/noticias/[slug]/page.tsx`: news article page (SSG from the feed).
- `src/app/components/`:
  - `SiteShell.tsx`: shared chrome (server component). Builds the nav counts
    and wraps content, band and footer in `ShellFrame`.
  - `ShellFrame.tsx`: client frame. Fixed yellow sidebar (`Rail.tsx`) and the
    vertical tape on the left; the page column (top bar + content) is offset
    by `--sidebar-w` + `--vtape-w` from `lg` up.
  - `Rail.tsx`: the site menu. Always visible from `lg` up; below `lg` it is a
    drawer opened from the top bar.
  - `TopBar.tsx`: sticky black bar with the ticker, search, theme toggle and
    links. `SearchOverlay.tsx` handles search (goes to `/noticias?q=...`).
  - `ThemeToggle.tsx`: light/dark toggle, stored in `localStorage` under
    `jsm-theme`. Dark is the default; light is opt-in via `data-theme="light"`.
  - `Ticker.tsx`: breaking-news strip (server component, uses the cached feed).
  - `NewsBand.tsx`, `FooterInterno.tsx`: bottom-of-page band and footer.
  - `NewsCard.tsx`, `SplitText.tsx`, `ArticleTools.tsx`, `RevealOnScroll.tsx`:
    news cards, animated headline words, article font/copy tools, and the
    scroll-reveal observer for `[data-r]` elements.
- `src/data/`: static content for projects (`proyectos.ts`) and CV (`resume.ts`).
- `src/lib/noticias.ts`: fetches, filters (JS-related only), and normalizes
  news. Exposes `getJavascriptNews` and `getNoticiaBySlug`.

## Design system

The look follows the Kiosk magazine theme. Its colors are CSS variables so
both themes work with Tailwind opacity modifiers.

- Tokens are defined in `src/app/globals.css` (`--c-bg`, `--c-surface`,
  `--c-rule`, `--c-ink`, `--c-muted`, `--c-accent`, `--c-on-accent`). Dark is
  the `:root` default; the light theme overrides them under
  `[data-theme='light']`.
- `tailwind.config.js` maps those tokens to `js-*` color names:
  `js-yellow` (accent), `js-black` (text on accent), `js-void` (page),
  `js-surface` (cards), `js-ink` (text), `js-muted`, and `js-rule` (dividers).
- The sidebar, top bar and ticker are always yellow/black in both themes. On
  black backgrounds use `text-[rgb(var(--c-accent))]` for yellow text, because
  `text-js-yellow` is darkened on the light theme for readability on paper.
- News photos use the `photo-bw` class (grayscale, color on hover of `.group`).
- Use `border-js-rule` / `divide-js-rule` for neutral lines and
  `text-js-yellow` / `bg-js-yellow` for accents.
- Headlines use `font-display` with `font-black` and `uppercase`. Body text uses
  `font-light`, and long-form article text uses `font-serif`.
- Scroll-reveal: add `data-r` (and optionally `style={{ '--d': '0.1s' }}`) to
  an element. Reduced-motion users get the content without animation.

## Conventions

- Keep UI copy in Spanish. Keep code identifiers in English where they already
  are, and in Spanish where the data model already uses Spanish names
  (`noticia`, `titulo`, `resumen`, `fuente`).
- Route-level data fetching stays in server components. Use `'use client'` only
  for state, effects, or browser APIs.
- External news images use plain `<img>` (domains are not whitelisted for
  `next/image`).
- Do not add the `Co-Authored-By` trailer or any AI attribution to commits,
  PRs, or code comments.
