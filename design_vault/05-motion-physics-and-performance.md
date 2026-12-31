# 05 - Motion Physics, Accessibility & Next.js 16 Performance

## 1. Emil Kowalski Motion Specification (`emil-design-eng`)

Great engineering interfaces feel fast, physical, and interruptible - never sluggish or theatrical.

### Timing & Easing Table
- **Micro-feedback (button press, toggle, copy chip)**: `120ms`, `ease-out`, `:active { transform: scale(0.98) }`.
- **Standard UI transitions (hover row focus, tab indicator, filter pill, command menu)**: `180ms`, `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Drawer / Modal / Proof Stage switch**: `220ms`, `cubic-bezier(0.23, 1, 0.32, 1)` from `opacity: 0; transform: translateY(6px) scale(0.985)` (never scale from `0`).
- **Page entry (`PageTransition.tsx`)**: `160ms` pure opacity + `4px` Y-settle. Zero full-screen curtain boxes blocking user input.

### Strict Motion Guardrails (`taste-skill` §5.D & §6)
1. **No `transition: all`**: Every CSS transition specifies exact GPU/compositor or color properties (`transition-property: transform, opacity` or `color, background-color, border-color`).
2. **Hover Gating**: All hover transforms and Paco-style sibling row dimming live inside `@media (hover: hover) and (pointer: fine)` so mobile touch taps never stick in half-hovered states.
3. **No `window.addEventListener('scroll')` State Loops**: Scroll choreography stays strictly inside CSS, IntersectionObserver/`whileInView`, or isolated GSAP `ScrollTrigger` leaf components with full `ctx.revert()` cleanup.
4. **Never Mix Libraries in One Tree**:
   - `framer-motion` handles UI state transitions (`layoutId` tabs, command palette, proof output transitions).
   - Three.js / R3F (`LanyardCardClient`, `RubiksCubeClient`) are dynamically imported (`ssr: false`) inside isolated leaf containers with zero Framer Motion wrappers fighting their RAF loop.
5. **Mandatory Reduced Motion**: `@media (prefers-reduced-motion: reduce)` and `useReducedMotion()` collapse transforms and continuous animations to instant opacity states.

---

## 2. Next.js 16.2.9 & Tailwind v4 Engineering Constraints

1. **Variable Google Fonts Cold-Build Rule**:
   - In Next.js 16.2.9 Turbopack, passing a discrete `weight: [...]` array to variable Google Fonts (`Geist`, `Geist_Mono`) crashes cold Vercel builds when `.next` is empty.
   - Always configure `Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })` **without** `weight`.
2. **Tailwind v4 `@layer base` Cascade Rule**:
   - Unlayered element selectors (`a { color: inherit }`, `button { ... }`) in `globals.css` override Tailwind v4 `@layer utilities` (`text-accent`, `bg-surface`).
   - All element resets MUST reside inside `@layer base { ... }`.
3. **Dynamic Route Params (`Next.js 16`)**:
   - In `app/work/[slug]/page.tsx`, `params` is a `Promise<{ slug: string }>` and must be awaited (`const { slug } = await params`).
4. **Scrollbars & Native Cursor**:
   - Restore clean, subtle native scrollbar styling and native OS pointer (`cursor: default` / `cursor: pointer`) instead of hiding scrollbars or intercepting mouse coordinates with a custom cursor DOM ring.
