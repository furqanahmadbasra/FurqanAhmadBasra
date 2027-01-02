export const identityDisciplines = [
  {
    title: 'Edge AI & Small Language Models',
    line: 'Exploring distillation and quantization for speech and language models on local hardware.',
    anchorProject: 'Edge-SLM & Offline Diagnostic AI',
    anchorSlug: 'ternary-diagnostic',
  },
  {
    title: 'Intent-Gated RAG & Agents',
    line: 'Using classifiers to decide when to search and rerankers to choose which passages to show.',
    anchorProject: 'Clutch.ai & Flowra',
    anchorSlug: 'clutch-ai',
  },
  {
    title: 'Distributed & Conflict-Free State',
    line: 'Building shared editors and exploring how CRDTs reconcile changes after a disconnect.',
    anchorProject: 'DreamHome CRDT Canvas',
    anchorSlug: 'dreamhome',
  },
  {
    title: 'Compilers, Indexing & OS Internals',
    line: 'Building a C++ search index, a compiler for a subset of C, and a simulator for memory error correction.',
    anchorProject: 'Axion & Mini Compiler',
    anchorSlug: 'compiler',
  },
];

export const engineeringPrinciples = [
  {
    title: 'Know what the abstraction costs',
    detail:
      'Before reaching for managed libraries, I built open-addressed hash tables in zero-STL C++, lowered ASTs into Three-Address Code and LLVM IR, and simulated Hamming parity bits by hand. Understanding memory layout and instruction cost makes every higher-level Python or TypeScript system sharper.',
  },
  {
    title: 'Design for offline and contested edges',
    detail:
      'Real software rarely runs on a quiet localhost loop. Whether handling concurrent offline peer edits via Lamport CRDTs, filtering anomalous network packets inside an NSTP Linux firewall, or running distilled diagnostic models without internet, systems must stay deterministic under pressure.',
  },
  {
    title: 'Gate probabilistic models behind hard evidence',
    detail:
      'Language models are strongest when paired with deterministic guardrails: sequence intent gates that block unnecessary retrieval, LSH deduplication that cleans noisy corpora, inline passage citations, and human-gated approval before mutating external tools.',
  },
];

export const chaptersOfJourney = [
  {
    period: '2023 - Foundations',
    heading: 'Stack-only C and relational ACID backends',
    note: 'Started BS Computer Science at NUST Islamabad writing procedural C with zero heap allocation in Raylib, followed by transactional Java Spring Boot and MySQL retail architectures.',
  },
  {
    period: '2024 - Internals',
    heading: 'Zero-STL C++ search barrels and probabilistic graphs',
    note: 'Engineered Axion (a 64-barrel inverted index searching 50,000+ documents in under 50ms without STL containers), Bayesian clinical inference networks, and quantitative enterprise threat models.',
  },
  {
    period: '2025 - Defense & Scale',
    heading: 'NSTP AI firewall internship, 10M-row ETL, and OS fault tolerance',
    note: 'Joined Agritech Cybersecurity Zone at NSTP to wire ML anomaly detectors into live Linux firewall pipelines, cleaned 10M+ scouting records, cut email triage latency by 40% with IntelliMail, and simulated Hamming SEC-DED patrol scrubbing.',
  },
  {
    period: '2026 - Edge & Distributed',
    heading: 'LLVM IR compilers, Lamport CRDTs, and offline Edge AI & SLMs',
    note: 'Built a 5-pass C-to-LLVM IR optimizing compiler, a lock-free CRDT collaborative workspace, an intent-gated speech RAG assistant, freelance AI automations, and ongoing final-year research on offline Edge AI and distilled Small Language Models.',
  },
];

export const capabilityConstellations = [
  {
    name: 'Edge AI, SLMs & Retrieval',
    proof: 'Clutch.ai, Edge-SLM Research, Document Intelligence',
    items: [
      'PyTorch',
      'Small Language Models (SLMs)',
      'Knowledge Distillation',
      'LoRA / QLoRA (Unsloth)',
      'Quantized Edge Inference',
      'Faster-Whisper (INT8)',
      'BiLSTM Attention',
      'Cross-Attention Reranking',
      'ChromaDB & Pinecone',
    ],
  },
  {
    name: 'Compilers & Low-Level Systems',
    proof: 'Mini Compiler, Axion Search, Hamming ECC',
    items: [
      'C++ (Zero-STL)',
      'C',
      'Flex & Bison (LL(1))',
      'Three-Address Code (TAC)',
      'Clang / LLVM IR',
      'Custom Hash & Barrel Indexes',
      'Hamming SEC-DED Parity',
      'Linux CLI & Bash',
    ],
  },
  {
    name: 'Distributed Backends & Data',
    proof: 'DreamHome CRDT, Flowra, 10M-Row Analytics',
    items: [
      'FastAPI',
      'Node.js & Express',
      'Java Spring Boot',
      'Crow C++ HTTP',
      'Lamport Clocks & CRDTs',
      'Socket.IO & MQTT',
      'PostgreSQL (Prisma) & Redis',
      'Hadoop MapReduce & MinHash LSH',
      'n8n Workflow Automation',
    ],
  },
  {
    name: 'Product Interfaces & Spatial Web',
    proof: 'Portfolio Workbench, Custom Cover Studio, Flutter Chat',
    items: [
      'TypeScript',
      'Next.js (App Router)',
      'React 19',
      'Tailwind CSS',
      'Konva.js 2D Canvas',
      'Three.js / WebGL',
      'Leaflet.js Geospatial',
      'Flutter & Dart',
      'PySide6 Desktop Telemetry',
    ],
  },
];

export const craftSignals = [
  {
    role: 'Freelance AI, Web & Automation Engineer',
    place: 'Independent Client Delivery',
    time: 'Jan 2026 - Present',
    line: 'Building document search tools, n8n workflows, dashboards, and websites for clients.',
  },
  {
    role: 'AI / ML Cybersecurity Intern',
    place: 'Agritech Cybersecurity Zone - NSTP, Islamabad',
    time: 'Jun 2025 - Aug 2025',
    line: 'Cleaned large Linux network traffic captures, trained behavioral anomaly and web-attack classifiers, and integrated live ML scoring alongside deterministic firewall rules.',
  },
  {
    role: 'BS Computer Science (Final Year)',
    place: 'National University of Sciences and Technology (NUST)',
    time: '2023 - 2027',
    line: 'Coursework in compilers and distributed systems, with research on smaller models for offline use.',
  },
];
