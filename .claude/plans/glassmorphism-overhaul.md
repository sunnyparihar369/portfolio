# Omnitrix Portfolio — "100x" Glassmorphism Overhaul

Goal: bring the lower half of the site (Skills → Contact) up to the hero's
cinematic bar, using a unified glassmorphism design language, richer city
realism, and premium scroll-driven motion. Choices confirmed:
- Bold glassmorphism overhaul
- Enhance the current CSS/SVG city (no 3D rebuild)
- Apply the glass language site-wide (unified)

---

## Phase 1 — Design system foundation (`styles/index.css`)
The backbone everything else uses. Add reusable tokens + utility classes:
- **Glass tokens:** `--glass-bg`, `--glass-border`, `--glass-blur`, `--glass-hi`
  (top highlight), layered shadows for real depth.
- **`.glass` utility:** frosted panel — `backdrop-filter: blur+saturate`,
  translucent gradient bg, 1px light-catching border, inset top highlight,
  soft drop shadow. This replaces the flat `linear-gradient(panel)` cards.
- **`.glass--edge` animated conic-gradient border** (slow rotating green/pink
  sheen) for hero-tier cards (project card, about badge).
- **Section rhythm:** larger vertical padding, consistent `--section-gap`, a
  reusable `.section-eyebrow` + kicker treatment, decorative corner ticks.
- Respect `prefers-reduced-motion` for every new animation.

## Phase 2 — City realism (`HeroCity.jsx` / `.css`)
Keep it CSS/SVG (fast) but add depth + life:
- **3 parallax skyline layers** (far/mid/near) at different opacities/blurs;
  subtle mouse-parallax offset via CSS vars driven from a light pointer hook.
- **Richer buildings:** varied silhouettes (setbacks, antennas, rooftop lights),
  a few taller "hero" towers, occasional bright billboard rectangles (pink).
- **Road:** faint wet-asphalt reflection of the lane glow + car light streaks
  reflected below; soft moving fog band at the horizon; distant tail/head-light
  specks drifting on a far cross-street.
- **Atmosphere:** gentle vertical light shafts from the brightest towers,
  slow-drifting particles/embers rising. All GPU-cheap (transform/opacity only).

## Phase 3 — Content sections re-skin (biggest visual win)
Rebuild the visual layer of each (content/data unchanged):

- **About "Plumber Profile"** (`About.jsx`, `Content.css`)
  → Glass ID-card with animated edge, a scanline sweep, the PixelHero framed in
  a glowing hex bezel, stat chips (NIT Bhopal · Dakshana · Pre-final year) as
  glass pills, and the bio in a second frosted panel beside it. Two-column on
  desktop, stacked on mobile.

- **Experience "Mission Log"** (`Experience.jsx`, `Content.css`)
  → Glowing animated timeline: the spine draws in on scroll (scaleY), each node
  pulses, cards become glass with tilt (already wired) + a "LOG //" mono header
  and date as a glass chip. Hover lifts + brightens the node.

- **Achievements "Unlocked Badges"** (`Achievements.jsx`, `Content.css`)
  → Glass badge tiles with animated edge on hover, an unlock "pop" reveal
  (scale+glow) via Reveal, holographic icon discs, and a subtle shine sweep.
  Certifications row as slimmer glass chips.

- **Contact "Comms Channel"** (`Contact.jsx`, `Content.css`)
  → Centered glass "console" panel: channel buttons become glass with icon
  discs that light on hover; the pink résumé CTA stays the focal point; footer
  becomes a thin glass strip. Optional faint radar-sweep motif behind.

## Phase 4 — Motion & polish
- **Section reveal upgrade:** richer `Reveal` variants (blur-in, clip-reveal)
  so panels assemble rather than just fade.
- **Scroll-linked accents:** eyebrows/among headings get a mono "typing"/glitch
  tick; section dividers with animated hex ticks.
- **Consistent hover language:** every interactive surface shares the same
  glass-lift + glow response.
- Keep the custom cursor/magnetic buttons already shipped.

## Phase 5 — QA / perf pass
- Verify glass `backdrop-filter` performs (cap blur radius; the fixed grain +
  bloom already run — watch layering/z-index and paint cost).
- Reduced-motion audit; mobile/tier-low check (glass still looks good without
  the 3D canvas). Confirm no regression to hero/dials.
- Production build (`npm run build`) sanity check.

---

## Files touched
- `src/styles/index.css` (glass tokens + utilities) — core
- `src/components/HeroCity.jsx` + `.css` — city depth/realism
- `src/sections/About.jsx`, `Experience.jsx`, `Achievements.jsx`, `Contact.jsx`
- `src/sections/Content.css` (major rework)
- `src/components/HologramCard.css`, `NavRail.css`, `DialSection.css` (glass unify)
- `src/components/Reveal.jsx` (new variants)
- Possibly a small `usePointerParallax` hook for the city.

## Guardrails
- No content/copy changes unless asked; purely visual/motion.
- Everything gated on `prefers-reduced-motion`.
- No new heavy deps (pure CSS/SVG + existing framer-motion).
- Incremental: after Phase 2 and again after Phase 3 I'll pause for your eyes
  before continuing, so we course-correct early.
