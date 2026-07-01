# Omnitrix Portfolio — Design Spec

**Date:** 2026-06-22
**Owner:** Sunny Parihar
**Purpose:** A Ben 10 / Omnitrix-themed 3D personal portfolio to showcase Sunny as an **AI Product Manager** candidate (targeting AI PM internships).

---

## 1. Goal & Success Criteria

Build a memorable, production-grade, **frontend-only** 3D portfolio website where the central interaction is an **Omnitrix** device. Instead of aliens, the dial cycles through Sunny's **skills** and **projects**. The site must:

- Feel like "the world's best Ben 10 themed portfolio" — high polish, real 3D, smooth motion.
- Clearly position Sunny for an **AI Product Manager** role (content is PM-first, not gimmick-first).
- Run smoothly on desktop, degrade gracefully on mobile/low-power devices.
- Deploy to a live URL (Vercel).

**Done when:** a recruiter can land on the site, watch the Omnitrix boot, explore skills + projects via the dials, read About/Experience/Achievements, and download the resume — all without jank, on desktop and mobile.

---

## 2. Tech Stack

- **Build:** Vite + React (TypeScript optional; default JS for speed).
- **3D:** Three.js via React Three Fiber (R3F) + `@react-three/drei` helpers.
- **Animation/UI:** Framer Motion for 2D/DOM transitions; R3F `useFrame` for 3D motion.
- **Styling:** CSS Modules or plain CSS with a small design-token file (no heavy UI framework).
- **Hosting:** Vercel (static SPA).
- **No backend.** Contact links are mailto/social; resume is a static PDF asset.

**Rationale:** R3F is the standard for production React 3D, gives declarative scene composition, and pairs well with drei for controls/loaders. Vite keeps iteration fast. Next.js is intentionally excluded — SSR adds complexity this SPA does not need.

---

## 3. Theme System

- **Palette:** classic Omnitrix green `#56ff5a` (primary glow) + deeper `#0bbb45`; charcoal/near-black bases `#020806` / `#04140a`; hologram cyan-green accents.
- **Era:** Classic 2005 Omnitrix — black/charcoal casing, glowing green hourglass faceplate.
- **Motifs:** hex-grid backgrounds, Plumber-badge framing, scanline/glow effects, techy mono headings + clean sans body.
- **Sound (optional, off by default, toggle in UI):** subtle Omnitrix activation/select blips.
- **Original assets only:** The Omnitrix device is an **original, Omnitrix-inspired** model — no copied official artwork, no Cartoon Network logos or the "Ben 10" wordmark. This keeps it a clean non-commercial homage suitable for recruiters.

---

## 4. Site Structure & Sections

Single-page scroll experience with anchored navigation. Order:

### 0. Boot Sequence (overlay)
- Black screen → Omnitrix faceplate rises → green energy flash + "RECALIBRATING…" → hourglass locks → overlay fades to reveal Hero.
- **Skip** button (top-right). Honors `prefers-reduced-motion`: skips straight to a static powered-on state.
- Runs once per session (remembered via `sessionStorage`).

### 1. Hero — The 3D Omnitrix
- Real rotatable 3D Omnitrix centered, idle auto-spin + glow + light particles.
- Name lockup: "SUNNY PARIHAR — AI Product Manager."
- Two glowing call-to-actions / scroll cues: **Skills Dial** and **Projects Dial**.
- Mouse drag rotates the device; subtle parallax.

### 2. Skills Dial
- A 3D rotary dial (drag to spin, or arrow buttons). Each detent = one skill slot.
- On select: green "transformation" flash → a **hologram card** appears with the skill name, short descriptor, and associated tools.
- **Skills (10):** Product Strategy & Roadmapping · User Research & Discovery · Feature Prioritization (RICE/MoSCoW) · LLM / Generative AI · Prompt Engineering · AI APIs (Claude/OpenAI/Gemini) · Python & Data Analysis · Rapid Prototyping (Cursor/v0/Bolt) · Agile / Sprint Execution · Go-to-Market.

### 3. Projects Dial
- A second, distinct dial cycling projects. Select → holographic project card: title, one-line pitch, stack, live link, impact metric.
- **Projects (3):**
  - **Memepreneur** — AI startup-validation platform. Stack: Next.js, Claude API. Link: memepreneur.dev. Impact: concept→prod in 2 weeks; pitch-deck analyzer.
  - **Hydrometallurgical Digital Twin** — rare-earth processing simulator. Stack: React, Gemini API. Link: hdt-v2.vercel.app. Impact: presented at Technosearch 2026.
  - **Crewtor** — JEE/NEET mentorship platform + AI counselling tool. Stack: React, Node.js, MongoDB. Link: crewtor.in. Impact: 100+ users; Co-Founder & Product Lead.

### 4. About — "Plumber Profile"
- ID-badge styled bio: NIT Bhopal (Materials & Metallurgical Eng.), pre-final year, student entrepreneur, Dakshana Scholar, AI product builder. Hologram badge aesthetic.

### 5. Experience — "Mission Log"
- Vertical glowing timeline. Entry: Crewtor — Co-Founder & Product Lead (Part-Time), Jan 2024–Present, with 2–3 milestone bullets (mentorship platform, AI counselling tool, 100+ users).

### 6. Achievements & Certifications — "Unlocked Badges"
- Glowing badge tiles. Achievements: Dakshana Scholar (top 0.5% of 200,000+), 3 shipped AI apps. Certifications: Generative AI for Product Managers · AI for Managers (Microsoft & LinkedIn) · Become an AI-Powered Marketer.

### 7. Contact + Resume
- Omnitrix-style buttons: Email (mailto), LinkedIn, GitHub. "Download Resume" button → serves the AI PM PDF (copied into the project as a static asset).

---

## 5. Component Architecture

Each unit has one purpose, a clear interface, and is independently testable.

- `App` — layout shell, section anchors, scroll orchestration, sound + reduced-motion context.
- `BootSequence` — full-screen overlay animation; props: `onComplete`, `reducedMotion`. Self-contained; emits completion.
- `OmnitrixCanvas` — R3F `<Canvas>` wrapper + lighting/environment; hosts 3D device(s). Shared by Hero and dials.
- `OmnitrixModel` — the 3D device mesh (procedural geometry, no external model file in v1). Props: `mode` ('idle' | 'skills' | 'projects'), `activeIndex`.
- `SkillsDial` — controller binding dial rotation → active skill index; renders `HologramCard`.
- `ProjectsDial` — same pattern for projects.
- `HologramCard` — DOM/Framer-Motion overlay card; props: data object. Pure presentational.
- `Section` — generic scroll section wrapper (title, hex-grid bg).
- `AboutBadge`, `ExperienceLog`, `BadgeGrid`, `ContactPanel` — content sections (mostly 2D/DOM, themed).
- `data/` — `skills.js`, `projects.js`, `profile.js`, `achievements.js`. **All content lives here**, separated from components, so updates are trivial.

**Data flow:** static data modules → section components → presentational sub-components. Dial rotation state is local to each dial; no global store needed (a small React context only for sound + reduced-motion + boot-done flags).

---

## 6. Performance & Fallbacks

- **Device tier check:** on mount, detect mobile/low-power (coarse pointer + low `hardwareConcurrency` / small viewport). Low tier → render a **lightweight faux-3D dial** (CSS/SVG, no WebGL Canvas) instead of R3F.
- **Lazy-load** the 3D Canvas; show a themed loader (drei `<Loader>` styled green).
- Cap pixel ratio (`dpr={[1, 2]}`), pause `useFrame` when Canvas off-screen, use instancing where possible.
- Honor `prefers-reduced-motion`: disable auto-spin, boot animation, and heavy particle effects.
- Target: smooth 60fps on a mid-range laptop; usable + attractive on a mid-range phone.

---

## 7. Accessibility

- Keyboard: dials operable via arrow keys + Enter; Skip-intro focusable first.
- All content (skills, projects, bio) present as real DOM text (not locked inside canvas) for screen readers and SEO — the 3D is an enhancement layer over accessible content.
- Sufficient contrast for body text; green used for accents/headings, not long-form reading.

---

## 8. Out of Scope (v1)

- No CMS/backend, no contact form submission, no blog.
- No imported high-poly GLTF model in v1 (procedural geometry first; can upgrade later).
- No multi-language, no analytics dashboard (a simple privacy-friendly analytics snippet optional later).

---

## 9. Open Items / To Confirm During Build

- Exact skill descriptors + proficiency framing (pull/refine from resume).
- Whether to add light Omnitrix sound FX in v1 or defer.
- Final resume PDF asset to embed (use `Sunny_Parihar_AI_PM_Resume.pdf`).

---

## 10. Build Phases (preview — detailed in implementation plan)

1. Scaffold Vite+React+R3F, theme tokens, data modules, deploy skeleton.
2. Hero Omnitrix 3D model + idle motion + drag.
3. Boot sequence + reduced-motion + skip.
4. Skills Dial interaction + hologram cards.
5. Projects Dial + project cards.
6. About / Experience / Achievements / Contact sections.
7. Mobile faux-3D fallback + performance pass.
8. Polish (sound, particles, transitions) + deploy to Vercel.
