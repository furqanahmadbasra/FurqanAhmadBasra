# Design Vault - Anti-Slop Portfolio Architecture for Furqan Ahmad Basra

This directory holds the complete visual, typographic, narrative, layout, interaction, and prompt-engineering specification for `furqanahmadbasra.vercel.app`. Every architectural decision was finalized **before modifying application code**, combining live `/browser` teardowns (`rauno.me`, `paco.me`, `emilkowal.ski`, `recent.design`) with local design-engineering specifications (`taste-skill`, `frontend-design`, `emil-design-eng`, `linear-design-system`, `cursor`, and `vercel`).

## Vault Index

1. `01-brand-identity-and-storytelling.md` - Core positioning, 4-chapter narrative arc, FYP public-safe framing, tone of voice, and mechanical copy bans (zero em-dashes, zero corporate fluff).
2. `02-color-surfaces-and-typography.md` - Warm Carbon (`#0B0B0A`) + Warm Paper (`#F7F7F4`) dual-theme surface ladder, single Ember Vermilion (`#E8551E`) signal accent, and `Geist` + `Geist Mono` typographic scale.
3. `03-layout-architecture-and-7-pages.md` - Non-repeating layout families and section-by-section wireframes across all 7 routes (`/`, `/about`, `/work`, `/work/[slug]`, `/projects`, `/lab`, `/contact`).
4. `04-components-and-executable-proofs.md` - Specifications for the 4 code-native interactive Proof Objects replacing synthetic Pillow `.webp` drawings, plus Command Menu (`Cmd+K`) and spatial 3D isolation.
5. `05-motion-physics-and-performance.md` - Emil Kowalski `<200ms` `cubic-bezier(0.23, 1, 0.32, 1)` motion physics, GSAP vs. Motion isolation rules, Next.js 16 cold-build safety, and Core Web Vitals budgets.
6. `06-design-references-and-anti-slop-prompts.md` - Benchmark teardowns, organized visual references (`references/benchmarks/`), extracted token files (`references/token-extracts/`), and reusable anti-slop system prompts.

## Calibrated Design Dials (`taste-skill` Contract)

- **`DESIGN_VARIANCE`: 8 / 10** - Asymmetric two-track editorial grids (`220px` sticky index rail + `1fr` content stage), focus-dimming borderless tables, and interactive workbenches; strict single-column collapse below `768px`.
- **`MOTION_INTENSITY`: 6 / 10** - Sub-`200ms` physical UI feedback, shared-layout `layoutId` indicators, isolated 3D Lanyard & Rubik's state cube, and mandatory `prefers-reduced-motion` static degradation.
- **`VISUAL_DENSITY`: 6 / 10** - Balanced between Paco Coursey's editorial breathing room and Linear/Cursor's `1px` hairline technical precision.

## Pre-Flight Mechanical Contract

- [x] **Zero em-dashes (`—`) or en-dashes (`–`)** anywhere in visible copy, metadata, or UI strings. Use hyphens (`-`), colons, commas, or periods.
- [x] **2 Font Families Max**: `Geist` (variable geometric sans) + `Geist Mono` (`tabular-nums` monospace). No `Instrument_Serif` spliced into headlines; no last-word orange coloring.
- [x] **1 Signal Accent Max**: Ember Vermilion (`#E8551E` dark / `#D9460F` light), zero purple/indigo radial glow blobs, zero multi-color button rows.
- [x] **No Custom Cursor / Click Sparks**: Native OS pointer for zero input latency.
- [x] **Eyebrow Discipline**: Plain functional labels, zero `01 //` numbering on non-sequences, rationed to at most `ceil(sections / 3)`.
- [x] **Executable Proof Over Fake Mockups**: Real interactive TypeScript algorithm simulations + native vector architecture schematics instead of fake 3-dot macOS Pillow drawings.
- [x] **SEO & GitHub Profile Preservation**: All 29 sitemap URLs (`/`, `/about`, `/projects`, `/work`, `/lab`, `/contact`, and all 23 `/work/[slug]` routes), JSON-LD schemas, `llms.txt`, Google verification file, and pixel-art GitHub `README.md` preserved intact.
