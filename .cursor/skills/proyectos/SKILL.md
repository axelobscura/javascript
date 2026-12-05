---
name: proyectos
description: >-
  Design and iterate the /proyectos showroom on JavaScript México with real
  website screenshots, visible brand colors, and browser-verified UI. Use when
  editing src/app/proyectos, src/data/proyectos.ts, the trending design gallery,
  project visuals, or when the user mentions /proyectos, design gallery,
  trending sites, or showroom design.
disable-model-invocation: true
---

# /proyectos

live feedback with images, design mostly

## Goal

Treat `/proyectos` as a **visual design surface**, not a text list. Every change
must show **real images** and **clear color**. Abstract CSS-only “moods” are a
fallback, never the primary preview.

## Files

- `src/app/proyectos/page.tsx` — layout, gallery UI, mood/screenshot tiles
- `src/data/proyectos.ts` — `proyectos` + `trendingGallery` data
- `public/` — optional local preview assets if remote screenshots fail

## Design rules (this site)

- Yellow/black Kiosk language: `js-yellow`, `js-ink`, `js-void`, `js-rule`
- One job per section; no card clutter in the hero-like featured block
- Gallery tiles **are** interactive links — borders/hover OK
- Prefer photographic or live site captures over flat gray placeholders
- Each gallery item needs a **brand accent color** visible in the tile
  (bar, frame, or overlay), not only black/white/yellow chrome

## Images (required)

For trending / reference sites:

1. **Store captures in `public/proyectos/{id}.jpg`** and set `image: '/proyectos/{id}.jpg'`.
   Do **not** rely on remote screenshot APIs in `<img src>` (thum.io / mshots
   often show blank or solid color in production).
2. Refresh captures with WordPress mshots download when updating the gallery:
   `https://s0.wp.com/mshots/v1/{urlencoded-url}?w=1200&h=750`
3. Always set meaningful `alt` text (site name + trend).
4. If a file is missing, keep a **colorful** CSS fallback that uses `accent` —
   never a flat gray empty box.

## Data shape for gallery items

```ts
{
  id: string
  name: string
  trend: string
  year: string
  note: string
  href: string
  accent: string // CSS color, e.g. '#FFD800' or '#5E6AD2'
  mood?: 'neon-brand' | 'bento' | 'type' | 'dark-glow' | 'world-3d' | 'product'
}
```

## Workflow (do this every time)

1. Edit data and/or page markup for images + accents.
2. Open `http://localhost:3000/proyectos` in the browser tools.
3. Scroll to the changed section; **take a screenshot**.
4. **Read the screenshot image** — confirm tiles show photos/captures and
   distinct colors (not empty gray).
5. If images are missing or washed out, fix and re-screenshot before saying
   the work is done.

## Done when

- [ ] Tiles show real site imagery (or vivid accent fallbacks)
- [ ] Accents/colors are obvious in the screenshot
- [ ] External links open the live sites
- [ ] Browser screenshot was inspected by the agent
