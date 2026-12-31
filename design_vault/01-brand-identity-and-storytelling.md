# 01 - Brand Identity & Engineering Storytelling

## 1. Core Positioning Statement

**Furqan Ahmad Basra** is a final-year Computer Science engineer at **NUST Islamabad** who builds across two layers rarely held by the same developer: **low-level systems internals** (zero-STL C++ search engines, multi-pass C/LLVM compilers, Hamming ECC memory scrubbers, Lamport-clock CRDTs) and **production applied AI** (compact Edge AI & Small Language Models, intent-gated speech RAG, and adversarial network defense).

> **The Portfolio Thesis:** *"The website is not a brochure claiming I can engineer systems. The website itself executes the systems."*

Instead of greeting visitors with vague agency slogans (*"Depth disguised as calm"*), every screen tells a concrete, verifiable engineering story backed by interactive live simulations right inside the browser.

---

## 2. Public-Safe Research Framing (FYP Policy)

Per explicit direction, unpublished low-level Final Year Project specifics (such as exact ternary weight bitwidths or raw clinical dataset recipes) are **generalized publicly** so core research novelty remains protected prior to publication:
- **Public Title**: **Edge-SLM & Offline Diagnostic AI** (preserving route slug `/work/ternary-diagnostic` so all 29 indexed Google Search Console & Bing Webmaster URLs remain 100% intact with zero 404s).
- **Public Framing**: Focuses on **Edge AI, Small Language Models (SLMs), teacher-student knowledge distillation, and offline multimodal acoustic/clinical decision support** engineered to run deterministically on low-cost laptops without cloud connectivity.

---

## 3. The 4-Chapter Narrative Arc

Every page in the portfolio connects back to one cohesive career trajectory rather than dumping 23 disconnected projects:

### Chapter I - Beneath the Abstraction (Systems & Compilers)
Before relying on black-box libraries, Furqan built core computing primitives by hand at NUST:
- **Zero-Heap Procedural C (`Semester 1`)**: Stack-only game loop and recursive Minimax solver in Raylib.
- **Axion Zero-STL Search Engine (`Semester 3`)**: Custom open-addressed hash tables, 64-barrel inverted/positional indexes, and TF-IDF ranking in raw C++ achieving `<50ms` lookup across `50,000+` documents.
- **OS Hamming SEC-DED Memory Scrubber (`Semester 5`)**: Bit-level parity encoding and patrol scrubbing maintaining data integrity under stochastic fault injection.
- **Mini Compiler & LLVM IR Optimizer (`Semester 6`)**: Flex lexer, LL(1) Bison parsers, scoped type checker, 5 fixed-point Three-Address Code optimization passes, and Clang LLVM IR lowering (`1.62x` measured speedup).

### Chapter II - Distributed State & Production Web
Moving up the stack, low-level rigor translates directly into distributed consistency and user-facing web platforms:
- **DreamHome Collaborative Canvas (`Semester 6`)**: Lock-free multi-user 2D architecture workspace synchronized via **Lamport logical clocks** and **Last-Writer-Wins CRDTs** over WebSockets, Redis, and PostgreSQL.
- **Flowra Agentic Orchestrator (`Semester 6`)**: Event-driven webhook bus correlating GitHub commit/PR evidence against Slack/Discord updates before mutating Jira state with human approval.
- **Freelance AI & Full-Stack Delivery (`2026 - Present`)**: Production Next.js web platforms, n8n multi-step automations, and ETL reporting pipelines built directly for commercial stakeholders.

### Chapter III - Applied Retrieval & Defensive ML
AI models in production fail when retrieved context is noisy or traffic is adversarial:
- **Adaptive AI Firewall (`NSTP Internship, Summer 2025`)**: Paired deterministic Linux packet/rule filtering with trained behavioral anomaly classifiers inside live firewall monitoring pipelines at NUST's National Science & Technology Park.
- **Clutch.ai Speech RAG (`Semester 6`)**: Decoupled continuous quantized Faster-Whisper transcription from vector lookup using a sequence-level **BiLSTM-Attention intent gate**, contrastive embeddings, and cross-attention reranking.
- **Document Intelligence & IntelliMail (`Semesters 5-6`)**: Hadoop MapReduce + MinHash/LSH corpus deduplication and vector-memory correspondence workflows cutting triage response times by `40%`.

### Chapter IV - Intelligence at the Edge (Current Research)
- **Offline Edge AI & Small Language Models (`Final Year Research`)**: Compressing high-capacity neural teachers via knowledge distillation, parameter-efficient fine-tuning (LoRA / QLoRA), and quantized edge runtimes so diagnostic and language intelligence runs completely offline on budget hardware.

---

## 4. Tone of Voice & Mechanical Copy Rules

### Voice Calibration
- **First-person, plainspoken, technical, respectful of the reader's time** (inspired by Paco Coursey, Emil Kowalski, and Simon Willison).
- Lead with **what the system does and why the engineering problem was hard**, never with self-congratulatory adjectives.

### Strict Bans (`taste-skill` §9.D - §9.G)
1. **Zero Em-Dashes (`—`) or En-Dashes (`–`)**: Binary ban across headlines, body copy, metadata, buttons, JSON-LD descriptions, and captions. Use periods, commas, colons, parentheses, or standard hyphens (`-`).
2. **Zero AI Filler Verbs**: Never write *elevate, seamless, unleash, next-gen, revolutionize, cutting-edge, tapestry, delve, synergy, bespoke digital sanctuary*.
3. **Zero Last-Word Colored Headlines**: Headlines stay uniform high-contrast ink (`--ink`). Hierarchy comes from proportion, spacing, and crisp weight, not painting the last word orange.
4. **Zero Fake Version Stamps or Pretentious Micro-Meta**: No `v2.4.0-rc1`, no `01 // SECTION_NAME`, no `SCROLL TO EXPLORE`, no `PLATE 03 - ARCHIVE`.
