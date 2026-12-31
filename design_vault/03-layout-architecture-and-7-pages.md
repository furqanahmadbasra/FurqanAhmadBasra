# 03 - Layout Architecture & 7-Page Blueprint

## 1. Preserving All 7 Existing Routes (Zero SEO Breakage)

Every route in the live 29-URL Google Search Console & Bing Webmaster sitemap remains intact while receiving its own distinct structural layout:

1. `/` - **Narrative Flagship & Interactive Workbench**
2. `/about` - **Engineering Story, Trajectory & Principles**
3. `/work` - **Curated Domain Case Studies & Filter**
4. `/work/[slug]` - **23 Deep Technical RFC Case Studies**
5. `/projects` - **Complete 23-Build Focus-Dimming Hairline Ledger**
6. `/lab` - **Interactive Systems & Spatial 3D Playground**
7. `/contact` - **Direct Collaboration & Engineering Inquiry Desk**

---

## 2. Six Distinct Layout Families (Zero 3-Card SaaS Repetition)

1. **Asymmetric Hero Split (`7fr / 5fr`)**: Wide left typographic thesis (`max-w-3xl`, 2-3 line `h1`, concrete narrative lead, dual action row, inline live telemetry strip) paired with the isolated interactive 3D ID Lanyard stage on desktop (and clean portrait card fallback on reduced-motion/mobile).
2. **Editorial Sticky Left-Rail (`220px + 1fr`)**: Inspired by `paco.me` and technical monographs. A sticky left column holds the chapter title or section anchor while the right track unfolds long-form narrative, architecture decisions, and timelines.
3. **Interactive Proof Workbench (`4fr / 8fr` Control + Live Execution Stage)**: Left column presents system context and interactive controls; right stage runs live TypeScript simulations (Compiler IR optimizer, 64-barrel C++ hash router, Lamport CRDT sync, Edge SLM & RAG intent gate).
4. **Asymmetric Case-Study Dossier (`12-col` Staggered Editorial Blocks)**: Alternating `7/5` and `5/7` architectural deep-dives with native vector system schematics, problem-decision-outcome triads, and direct links into `/work/[slug]`.
5. **Paco-Style Focus-Dimming Hairline Ledger**: Full-width borderless index rows (`Year | System | Architecture Summary | Stack | ->`). Hovering the table dims sibling rows to `opacity: 0.42` while keeping the hovered row at `1.0` (`@media (hover: hover)`).
6. **4-Column Monospace Capability Spec Sheet**: Crisp `1px` hairline grid mapping core tools directly to the shipped systems that prove them (zero fake skill percentages or progress bars).

---

## 3. Page-by-Page Blueprint

### Page 1: `/` (Home - 7 Cohesive Chapters)
```text
+-------------------------------------------------------------------------+
| [FB] Furqan Basra    Home  Story  Work  Archive  Lab  Contact  [Cmd+K][*]|
+-------------------------------------------------------------------------+
| HERO (7fr / 5fr Asymmetric Split)                                       |
| Systems & Applied AI Engineer at NUST Islamabad                         |
| "I build software from low-level compilers and zero-STL C++             |
|  engines up to offline Edge AI and real-time distributed web apps."     |
| [Explore selected work ->]  [Interactive systems lab]                   |
|                                               +-----------------------+ |
| Verified anchors (hairline strip):            | Interactive 3D ID     | |
| NUST CS '27 | NSTP AI Firewall | 23 Systems   | Lanyard / Portrait    | |
+-----------------------------------------------+-----------------------+
| CHAPTER I: THE ENGINEERING STORY (220px Sticky Rail + 1fr Prose)        |
| Why I build from first principles before reaching for abstractions.     |
+-------------------------------------------------------------------------+
| CHAPTER II: LIVE EXECUTABLE PROOFS (Interactive Tabbed Workbench)       |
| [01 Compiler IR] [02 Zero-STL Search] [03 Lamport CRDT] [04 Edge AI/RAG]|
| Visitors run real optimization passes, hash barrels & CRDT merges live. |
+-------------------------------------------------------------------------+
| CHAPTER III: SELECTED SYSTEMS (4 Asymmetric Deep-Dive Showcases)        |
| 1. Edge-SLM & Offline Diagnostic AI   2. Clutch.ai Speech RAG           |
| 3. Axion Zero-STL Search Engine       4. DreamHome CRDT Canvas          |
+-------------------------------------------------------------------------+
| CHAPTER IV: TRAJECTORY LEDGER (220px Rail + Hairline Experience Rows)   |
| Freelance AI & Automation | NSTP AI Firewall Intern | NUST CS           |
+-------------------------------------------------------------------------+
| CHAPTER V: CAPABILITY MATRIX (4-Column Hairline Spec Sheet)             |
| Edge AI & RAG | Compilers & C/C++ | Distributed & Web | Data & Security |
+-------------------------------------------------------------------------+
| CHAPTER VI: ARCHIVE PREVIEW (Focus-Dimming Rows -> /projects) + FOOTER  |
+-------------------------------------------------------------------------+
```

### Page 2: `/about` (Engineering Story & Biography)
- **Editorial Header + Portrait Split**: Authentic portrait (`your_picture.jpeg`), Islamabad context, and first-person biography.
- **4-Stage Evolution Narrative (`220px` Rail + Timeline Chapters)**: From Semester 1 stack-only C in Raylib -> Semester 3 Zero-STL search barrels -> NSTP Linux AI Firewall internship -> Final-year offline Edge AI, SLMs, and distributed CRDTs.
- **3 Operating Principles**: Concrete engineering rules illustrated by actual bugs solved and architectural tradeoffs made.
- **Academic & Credentials Ledger**: NUST BS CS (`CGPA 3.21 / 4.00`), core systems & ML coursework, and verified certifications (Andrew Ng Machine Learning, Cisco Python, Full-Stack Web).
- **Current Research & Reading Bench**: What Furqan is actively exploring right now (SLM distillation, LoRA/QLoRA post-training, Rust/C++ bindings, deterministic agent workflows).

### Page 3: `/work` (Curated Domain Case Studies)
- **Sticky Filter & Instant Search Bar**: Shared-layout `layoutId` pill selector across *All Systems (23)*, *AI, RAG & Edge SLMs*, *Compilers & Low-Level C/C++*, *Distributed & Full-Stack*, *Cybersecurity*, and *Mobile*, plus live keyword filter.
- **Lead Featured Architecture Split**: Highlights flagship builds with live interactive schematic previews and problem-decision-outcome summaries.
- **2-Column Asymmetric Dossier Stream**: Detailed architectural cards with real pipeline stages and stack tags leading into `/work/[slug]`.

### Page 4: `/work/[slug]` (23 Technical RFC Case Studies)
- **Left Sticky Navigation Rail (`220px`)**: `<- Back to Work`, section anchors (*Overview*, *Live Proof / Schematic*, *Engineering Problem*, *Architecture Pipeline*, *Design Decisions*, *Related Systems*), and stack metadata.
- **Main RFC Column**:
  - Clear human summary + engineering intent.
  - **Embedded Live Executable Proof Object** automatically mounted for flagship slugs (`compiler`, `search-engine`, `dreamhome`, `ternary-diagnostic`, `clutch-ai`, `ecc-simulator`) and **Native Vector Topology Blueprint** for all other slugs.
  - Step-by-step architecture pipeline breakdown and concrete technical tradeoffs.
  - Sequential `Previous System` / `Next System` footer ledger.

### Page 5: `/projects` (Complete 23-Build Hairline Archive)
- **Paco/Rauno-Inspired Master Index**: Fast keyboard-searchable, domain-filterable hairline table of all 23 systems across 4 years, with focus-dimming hover states and expandable inline architecture summary drawer.

### Page 6: `/lab` (Interactive Systems & Spatial Playground)
- **Rauno `/craft`-Style Live Workbench**: Houses all **5 interactive sandboxes** in one hands-on engineering playground:
  1. *Multi-Pass C-to-TAC & LLVM IR Optimizer*
  2. *64-Barrel Zero-STL Hash Lexicon & Posting Intersector*
  3. *Dual-Peer Lamport Clock & LWW CRDT Network Partition Simulator*
  4. *Hamming (12,8) SEC-DED Memory Bit-Flip & Patrol Scrubber*
  5. *Interactive 3D Spatial Rubik's State-Space Cube* (isolated WebGL canvas with keyboard/button move controls).

### Page 7: `/contact` (Direct Collaboration & Inquiry Desk)
- **Left Column**: Direct one-click copy email (`furqanacc5785@gmail.com`), LinkedIn, GitHub, availability status (*Open to Applied AI, Systems, and Full-Stack Engineering roles - Islamabad & Remote*), and clear scope of engagements.
- **Right Column**: High-contrast, WCAG AA validated inquiry brief composer (`react-hook-form` + `zod`) that generates a structured engineering brief with one-click email launch + instant clipboard copy fallback.
