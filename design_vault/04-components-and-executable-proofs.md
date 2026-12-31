# 04 - Components & Executable Proof Objects

## 1. Replacing Synthetic Pillow `.webp` Mockups with Executable Proofs

The single highest-leverage upgrade in this redesign is retiring fake drawn macOS window images in the UI and replacing them with **real, interactive TypeScript/React algorithm workbenches** plus **data-driven native SVG/DOM architectural schematics**.

*(Note: Existing `/public/visuals/*.webp` files remain on disk solely so external `SoftwareSourceCode` OpenGraph/JSON-LD image URLs indexed by search engines never 404.)*

### Proof Object 1: `CompilerPassProof.tsx` (Systems & Compilers)
- **What it proves**: Furqan's Semester 6 C/Flex/Bison/LLVM IR compiler (`1.62x` speedup).
- **Interactive behavior**:
  - Users choose between 3 real C-subset snippets (*Loop Invariant & Strength Reduction*, *Constant Propagation & Dead Branch*, *Expression Tree Lowering*).
  - Users toggle individual optimization passes on/off: `Constant Folding`, `Constant Propagation`, `Loop-Invariant Code Motion`, and `Dead Code Elimination`.
  - Displays side-by-side **Unoptimized Three-Address Code (TAC)** vs. **Optimized SSA / LLVM-style IR**, computing live instruction-count reduction and estimated cycle savings in `tabular-nums`.

### Proof Object 2: `BarrelSearchProof.tsx` (Zero-STL C++ Information Retrieval)
- **What it proves**: **Axion**, Furqan's zero-STL C++ search engine achieving `<50ms` queries across `50,000+` documents.
- **Interactive behavior**:
  - Users type a multi-term or phrase query (or click preset technical queries like `"quantized acoustic distillation"`, `"lamport crdt websocket"`, `"llvm tac dead code"`).
  - Live pipeline visualizes:
    1. **Tokenizer & Stemmer** -> normalized lowercase terms.
    2. **FNV-1a 64-Barrel Hash Router** -> exact barrel hex shard (`Barrel #0x1F`) computed deterministically in browser JS matching C++ bitwise math.
    3. **Sorted Posting-List Intersection** -> ranked document hits with TF-IDF + positional proximity breakdown.

### Proof Object 3: `CrdtSyncProof.tsx` (Distributed Systems & Real-Time State)
- **What it proves**: **DreamHome** (Lamport logical clocks + Last-Writer-Wins CRDT collaborative workspace).
- **Interactive behavior**:
  - Two independent peer nodes (**Peer A - Islamabad** and **Peer B - Remote**) editing shared spatial object properties (`x`, `y`, `rotation`, `material`) with live **Lamport clocks (`L: 14`)**.
  - Users can toggle **`Network Partition (Offline Mode)`**, mutate both peers concurrently while disconnected, and click **`Heal Network & Merge CRDT`** to watch deterministic `(lamportClock, peerId)` resolution converge both nodes to identical state with an auditable operation log.

### Proof Object 4: `EdgeInferenceProof.tsx` (Edge AI, SLMs & Intent-Gated RAG)
- **What it proves**: **Clutch.ai** (sequence-level speech intent gating + cross-attention RAG) and **Offline Edge AI / Distilled SLMs**.
- **Interactive behavior**:
  - Users select realistic live audio/clinical/technical stream inputs (including casual filler utterances vs. genuine technical/diagnostic queries).
  - Shows why naive systems waste compute while Furqan's two-stage architecture gates execution:
    - Stage 1: **Quantized Stream Intake & Compact Intent Gate** (`SKIP` noise in `6ms` vs. `TRIGGER` retrieval/edge inference).
    - Stage 2: **Contrastive Retrieval / Distilled Offline Model Execution** with latency, memory budget (`RAM < 420 MB`), and grounded passage provenance.

### Proof Object 5 (Lab Exclusive): `HammingEccProof.tsx` (OS Fault Tolerance)
- **What it proves**: **ECC Memory Scrubbing Simulator** (`100%` recovery under single-bit upsets via Hamming SEC-DED).
- **Interactive behavior**:
  - Renders a live `12-bit` Hamming `(12,8)` encoded memory word (`8` data bits + `4` parity bits `P1, P2, P4, P8` + overall parity `P0`).
  - Visitors click any bit to **inject 1-bit or 2-bit cosmic-ray flips**, watch the parity syndrome binary vector compute live, and click **`Run Patrol Scrubber`** to auto-correct single-bit errors or trap uncorrectable double-bit faults.

---

## 2. Native Architectural Blueprint Schematic (`ProjectVisual.tsx`)

For all 23 projects across `/work` and `/work/[slug]`, `ProjectVisual.tsx` renders an authentic, razor-sharp **System Topology Blueprint** generated directly from the project's `architecture[]` pipeline stages, category domain, and `tech[]` primitives:
- Monospace node addresses, directed SVG dataflow connectors, domain-specific telemetry headers, and crisp light/dark theme adaptation (`0` blurry raster mockups, `0` layout shift, instant `0ms` render).

---

## 3. Navigation & Command Jumper (`CommandMenu.tsx`)

- Triggered via **`Cmd+K` / `Ctrl+K`** or clicking the subtle `Cmd K` button in the top bar.
- Instant fuzzy filter across:
  - **7 Pages** (`/`, `/about`, `/work`, `/projects`, `/lab`, `/contact`)
  - **5 Interactive Lab Simulators**
  - **All 23 Engineering Case Studies**
  - **Quick Actions**: *Copy Email Address*, *Toggle Dark / Warm Paper Theme*, *Open GitHub Profile*, *Open LinkedIn*.
