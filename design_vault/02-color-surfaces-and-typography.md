# 02 - Color Surfaces & Typography System

## 1. Dual-Theme Surface Architecture (70 - 20 - 10 Disciplined Balance)

Why the previous palette failed: Pitch-black `#07080B` collided with hyper-saturated `#120094` cobalt radial blurs and `#EF5514` orange pills simultaneously, creating an early-2023 AI-template neon aesthetic.

Our redesigned system draws directly from **Paco Coursey's warm carbon (`#1a1a1a` / `#282828`)**, **Linear's 4-step charcoal surface ladder**, and **Cursor's warm editorial paper (`#f7f7f4` / `#26251e` + single `#f54e00` accent)**:

- **70% Dominant Canvas**: Deep Warm Carbon (`#0B0B0A` in Dark Mode; Warm Paper `#F7F7F4` in Light Mode) - zero pure `#000000` or `#FFFFFF` canvas glare.
- **20% Secondary Structural Surfaces & Hairlines**: Elevated warm graphite panels (`#121210`, `#171714`, `#1E1D1A`) structured by crisp `1px` hairlines (`#262521` dark / `#E4E2DC` light) instead of heavy drop shadows or radial blurs.
- **10% Single Signal Accent**: **Ember Vermilion** (`#E8551E` dark / `#D9460F` light) - locked as the **single** brand chromatic voltage across primary interactive states, active indicators, live telemetry pulses, and text selection.

### CSS Custom Properties Contract (`app/globals.css`)

| Semantic Token | Dark Mode (Default: Warm Carbon) | Light Mode (`[data-theme="light"]`: Warm Paper) | Role & WCAG Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0B0A` | `#F7F7F4` | Primary page background (70% dominant) |
| `--bg-subtle` | `#11110F` | `#EFECE6` | Alternate band / sticky left rail / code gutter |
| `--bg-surface` | `#161613` | `#FFFFFF` | Interactive workbench & proof container (20% secondary) |
| `--bg-elevated` | `#1D1D19` | `#F3F1EC` | Hover row, command palette, active tab |
| `--border-hairline` | `#262521` | `#E3E1DA` | `1px` structural grid & table dividers |
| `--border-strong` | `#383630` | `#C9C6BC` | Focused container / active proof border |
| `--ink-primary` | `#F3F2EE` | `#1F1E1A` | Headlines & primary prose (`>14.5:1` AAA contrast) |
| `--ink-secondary` | `#A6A39B` | `#57544C` | Body paragraphs & summaries (`>7.2:1` AAA contrast) |
| `--ink-muted` | `#706D65` | `#7A766C` | Timestamps, secondary metadata (`>4.6:1` AA contrast) |
| `--accent` | `#E8551E` | `#D9460F` | Single signal accent (10% budget) |
| `--accent-hover` | `#F26630` | `#BF3B0A` | Primary CTA hover fill |
| `--accent-soft` | `rgba(232, 85, 30, 0.12)` | `rgba(217, 70, 15, 0.10)` | Subtle active badge/highlight wash |
| `--signal-ok` | `#2EA06B` | `#1B7F52` | Semantic pass / converged CRDT / zero-fault indicator (inside Proof widgets only) |
| `--signal-warn` | `#D99B26` | `#A87108` | Semantic bit-flip / partition state (inside Proof widgets only) |

---

## 2. Two-Font Precision Stack (`Geist` + `Geist Mono`)

We eliminate the 5 competing font families (`Syne`, `Instrument_Serif`, `Space_Grotesk`, `Plus_Jakarta_Sans`, `JetBrains_Mono`) in favor of a **2-font engineering pair** loaded cleanly via `next/font/google` variable fonts (**with zero discrete `weight` arrays** to prevent Next.js 16.2.9 Turbopack cold-build failures):

1. **`Geist` (`--font-sans`)**: Engineered geometric grotesque with razor-sharp terminals at display scale (`-0.035em` tracking) and effortless legibility at `15px-16px` editorial reading sizes.
2. **`Geist Mono` (`--font-mono`)**: Precision monospaced face with `font-variant-numeric: tabular-nums` enforced across all metrics, latency figures, compiler IR instructions, memory hex addresses, and archive years.

### Fluid Typographic Scale

| Token Role | Size (`clamp`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Display Hero (h1)` | `clamp(2.35rem, 4.4vw, 3.85rem)` | `500` | `1.06` | `-0.036em` | Hero & page lead headlines (`max-w-4xl` / `max-w-5xl`, strict 2-3 line cap) |
| `Chapter Heading (h2)` | `clamp(1.65rem, 2.6vw, 2.35rem)` | `500` | `1.14` | `-0.028em` | Major narrative & workbench titles |
| `System Title (h3)` | `clamp(1.15rem, 1.5vw, 1.375rem)` | `500` | `1.28` | `-0.018em` | Case study & proof headers |
| `Editorial Lead` | `1.125rem` (`18px`) | `400` | `1.62` | `-0.01em` | Opening narrative paragraphs (`62ch` max measure) |
| `Body Prose` | `0.96875rem` (`15.5px`) | `400` | `1.68` | `-0.005em` | Story copy & technical explanations (`65ch` max measure) |
| `UI Label / Nav` | `0.875rem` (`14px`) | `500` | `1.35` | `-0.005em` | Top bar links, buttons, tabs (never wraps to 2 lines) |
| `Mono Telemetry` | `0.78125rem` (`12.5px`) | `400` | `1.55` | `0.01em` | Code blocks, IR passes, archive metadata (`tabular-nums`) |
| `Section Kicker` | `0.75rem` (`12px`) | `500` | `1.4` | `0.06em` | Rationed plain-language section labels (max `ceil(sections / 3)`) |

---

## 3. Shape & Border Discipline

- **One Corner Radius Hierarchy**:
  - Outer workbench / proof stages: `12px` (`rounded-xl`)
  - Buttons, inputs, command palette items, code panes: `8px` (`rounded-lg`)
  - Inline technical chips: `6px` (`rounded-md`)
  - Zero oversized `rounded-3xl` cartoon bubbles.
- **Hairlines Over Box Soup**: Most sections sit directly on `--bg-canvas` separated by full-bleed or grid-aligned `1px solid var(--border-hairline)` rules rather than wrapping every paragraph inside a dark card.
