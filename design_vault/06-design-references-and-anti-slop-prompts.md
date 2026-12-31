# 06 - Design References & Anti-Slop Prompt Playbook

## 1. Benchmark Teardowns (Saved in `references/benchmarks/`)

All live screenshots captured via `/browser` during research are archived locally in `design_vault/references/benchmarks/`, alongside extracted token files in `design_vault/references/token-extracts/`:

### A. Paco Coursey (`paco.me` -> `paco-top.png`, `paco-craft.png`)
- **What we learned**:
  - Warm dark carbon canvas (`#1a1a1a`) with subtle `1px` hairlines (`#282828`) feels timeless, calm, and senior compared to pitch-black `#000` with neon radial blurs.
  - Asymmetric left margin rail (`~200px`) anchoring section titles while prose and project ledgers flow in the primary column creates instant editorial authority.
  - **Focus-dimming project rows**: Dimming non-hovered rows to `~0.42` opacity draws razor-sharp attention to a single system without needing chunky card borders.

### B. Rauno Freiberg (`rauno.me` -> `rauno-hero.png`, `rauno-craft.png`, `rauno-projects.png`)
- **What we learned**:
  - Tactile restraint: borderless index rows (`Title -------- Year`) and an interactive `/craft` workbench where every tile demonstrates real engineering behavior.
  - Software engineers stand out when visitors can manipulate state, toggle parameters, and feel micro-physics directly on the page.

### C. Emil Kowalski (`emilkowal.ski` -> `emil-top.png`)
- **What we learned**:
  - Single geometric sans + monospace stack, zero decorative badges, fast `<200ms` custom ease-out curves (`cubic-bezier(0.23, 1, 0.32, 1)`), and humble, concrete first-person writing.

### D. Cursor, Linear & Vercel (`references/token-extracts/`)
- **Cursor (`cursor-design-tokens.md`)**: Warm paper (`#F7F7F4`) + warm near-black ink (`#26251E`) + **one** disciplined orange-vermilion voltage (`#F54E00`) + weight `400/500` negative-tracked headlines + code occupying half the visual surface.
- **Linear (`linear-design-tokens.md`)**: 4-step dark surface ladder separated by `1px` borders, tabular monospace numerals, and keyboard-first (`Cmd+K`) navigation.
- **Vercel (`vercel-design-tokens.md`)**: `Geist` + `Geist Mono` typographic hierarchy and crisp architectural hairlines.

---

## 2. Reusable Anti-Slop Frontend Prompt Template

When extending this portfolio with new pages, blog posts, or interactive project proofs in the future, use this calibrated prompt structure so AI tools never regress into generic templates:

```markdown
ROLE & DESIGN CONTRACT:
Act as a Staff Design Engineer building inside Furqan Ahmad Basra's Next.js 16 portfolio (`design_vault/` spec).

STRICT VISUAL & COPY CONSTRAINTS:
1. Typography: Use ONLY `--font-sans` (Geist, weights 400/500, tracking -0.03em on headings, sentence case) and `--font-mono` (Geist Mono, `tabular-nums` for metrics, timestamps, memory addresses, and code). Never add a third font, never italicize serif words inside headlines, and never color the last word of a heading.
2. Surfaces & Color: Use ONLY semantic CSS tokens (`--bg-canvas`, `--bg-subtle`, `--bg-surface`, `--bg-elevated`, `--border-hairline`, `--ink-primary`, `--ink-secondary`, `--ink-muted`, and the single accent `--accent` `#E8551E`). Zero purple/blue radial glow blobs, zero gradient text, zero multi-color button groups.
3. Layout Rhythm: Avoid 3-equal-column SaaS card grids. Choose between the `220px + 1fr` Sticky Editorial Rail, the Focus-Dimming Hairline Table, or an Interactive Control + Execution Workbench (`4fr / 8fr`). Collapse cleanly to single-column below `768px`.
4. Proof Over Mockups: Never generate fake 3-dot macOS window divs or decorative stock cards. Build an executable, stateful interactive simulation or a data-driven architectural topology schematic.
5. Copy Hygiene: First-person, concrete engineering prose. ZERO em-dashes (`—`) or en-dashes (`–`) anywhere. Zero numbered eyebrows (`01 //`) on non-sequences. Zero AI filler verbs ("elevate", "seamless", "unleash", "next-gen").
6. Motion Physics: Transitions 120ms-200ms `cubic-bezier(0.23, 1, 0.32, 1)`. Animate explicit properties (`transform`, `opacity`, `color`, `border-color`), never `transition: all`. Gate hover transforms behind `@media (hover: hover) and (pointer: fine)` and honor `prefers-reduced-motion`.
```
