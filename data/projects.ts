export type ProjectCategory = 'ai-ml' | 'full-stack' | 'systems' | 'security' | 'mobile';

export interface Project {
  slug: string;
  title: string;
  intent: string;
  summary: string;
  purpose: string;
  architecture: string[];
  tech: string[];
  category: ProjectCategory;
  chapter: string;
  featured: boolean;
  visual: string;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-ml': 'AI & Signal Inference',
  'full-stack': 'Distributed & Web Systems',
  systems: 'Compilers & Low-Level',
  security: 'Defensive Intelligence',
  mobile: 'Mobile Architecture',
};

export const projects: Project[] = [
  {
    slug: 'ternary-diagnostic',
    title: 'Ternary-Diagnostic',
    intent: 'Ultra-low-bitwidth multimodal edge inference for disconnected clinical respiratory triage.',
    summary:
      'Designed to bring decision-support screening to zero-connectivity environments by distilling spectral bio-acoustic representations into ternary-quantized neural kernels executable on constrained hardware.',
    purpose:
      'Eliminating floating-point compute bottlenecks and cloud latency so diagnostic signal modeling operates deterministically offline.',
    architecture: [
      'Bio-Acoustic Signal Conditioning',
      'Time-Frequency Spectral Tensor',
      'Teacher-Student Logit Distillation',
      'Ternary Weight Discretization',
      'Offline Decision-Support Runtime',
    ],
    tech: ['Python', 'PyTorch', 'Spectral Acoustics', 'Knowledge Distillation', 'Ternary Quantization'],
    category: 'ai-ml',
    chapter: 'Final Year Research',
    featured: true,
    visual: '/visuals/ternary-diagnostic.webp',
  },
  {
    slug: 'clutch-ai',
    title: 'Clutch.ai',
    intent: 'Context-gated real-time speech retrieval pairing quantized ASR with cross-attention reranking.',
    summary:
      'Built to prevent noisy, indiscriminate LLM invocations during live technical dialogue—gating vector lookup behind sequence-level intent classification and domain-tuned contrastive embeddings.',
    purpose:
      'Decoupling continuous audio transcription from retrieval execution through neural intent filtering and hybrid local/cloud inference.',
    architecture: [
      'Dual-Stream Audio & VAD',
      'Quantized Speech Transcription',
      'Attention-Based Intent Gate',
      'Contrastive Vector Lookup',
      'Cross-Attention Reranker & Overlay',
    ],
    tech: ['Python', 'PyTorch', 'Faster-Whisper', 'BiLSTM Attention', 'ChromaDB', 'QLoRA'],
    category: 'ai-ml',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/clutch-ai.webp',
  },
  {
    slug: 'search-engine',
    title: 'Axion Search Engine',
    intent: 'Zero-STL C++ information retrieval engine built over custom hash lexicons and barrel indexes.',
    summary:
      'Engineered without standard container abstractions to control heap layout, collision resolution, and partitioned inverted/positional posting traversal directly in memory.',
    purpose:
      'Sustaining deterministic multi-term, phrase, and prefix lookup performance through manual memory partitioning.',
    architecture: [
      'Stream Tokenizer',
      'Open-Addressed Hash Lexicon',
      'Forward Document Registry',
      'Barrel-Partitioned Inverted Index',
      'Positional Phrase & TF-IDF Ranker',
    ],
    tech: ['C++ (Zero-STL)', 'Custom Hash Tables', 'Barrel Indexing', 'TF-IDF', 'Crow HTTP', 'React'],
    category: 'systems',
    chapter: 'Semester 3',
    featured: true,
    visual: '/visuals/search-engine.webp',
  },
  {
    slug: 'dreamhome',
    title: 'DreamHome',
    intent: 'Lock-free collaborative spatial canvas synchronized via Lamport logical clocks and LWW CRDTs.',
    summary:
      'Architected to eliminate pessimistic object locking across concurrent peers manipulating shared 2D room scenes—guaranteeing eventual state convergence and fault-tolerant session hydration.',
    purpose:
      'Reconciling out-of-order distributed mutations locally at interactive frame rates with replicated snapshot persistence.',
    architecture: [
      'Optimistic Scene Mutation',
      'Lamport Causal Timestamping',
      'WebSocket & Pub/Sub Relay',
      'Deterministic CRDT State Merge',
      'Replicated Relational Snapshots',
    ],
    tech: ['TypeScript', 'React', 'Konva.js', 'Socket.IO', 'Lamport Clocks', 'CRDTs', 'Redis', 'PostgreSQL'],
    category: 'full-stack',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/dreamhome.webp',
  },
  {
    slug: 'compiler',
    title: 'Mini Compiler & IR Optimizer',
    intent: 'Multi-pass language lowering toolchain spanning formal grammar parsing, TAC optimization, and LLVM IR.',
    summary:
      'Constructed to expose how high-level imperative constructs transform across lexical scanning, scoped semantic verification, intermediate representation passes, and target code emission.',
    purpose:
      'Eliminating redundant computation and dead control paths through composable fixed-point intermediate representation passes.',
    architecture: [
      'Lexical Token Scanner',
      'Formal Grammar & LL(1) Parsers',
      'Scoped Symbol & Type Checker',
      'Multi-Pass TAC Optimizer',
      'LLVM IR & Bytecode Backend',
    ],
    tech: ['C', 'Flex', 'Bison', 'LL(1) Tables', 'Three-Address Code', 'Clang / LLVM IR'],
    category: 'systems',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/compiler.webp',
  },
  {
    slug: 'flowra',
    title: 'Flowra',
    intent: 'Event-driven agentic orchestration correlating repository telemetry with asynchronous team streams.',
    summary:
      'Conceived to bridge the gap between conversational standup claims and verifiable version-control activity—enforcing human-in-the-loop approval before mutating project tracking state.',
    purpose:
      'Grounding automated workflow state transitions in cross-platform commit, review, and communication evidence.',
    architecture: [
      'Multi-Platform Webhook Intake',
      'Event Normalization Bus',
      'Agentic Proof-of-Work Correlator',
      'Discrepancy Telemetry Engine',
      'Human-Gated State Sync',
    ],
    tech: ['Node.js', 'AI Agents', 'REST Webhooks', 'GitHub API', 'Jira API', 'Slack / Discord APIs'],
    category: 'full-stack',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/flowra.webp',
  },
  {
    slug: 'document-intelligence',
    title: 'Document Intelligence Pipeline',
    intent: 'Distributed MapReduce deduplication and passage-cited hybrid retrieval over institutional corpora.',
    summary:
      'Designed to prune near-duplicate document revisions via locality-sensitive hashing prior to structure-aware chunking, lexical-graph ranking, and provenance-grounded synthesis.',
    purpose:
      'Preventing redundant corpus noise and ungrounded generation through probabilistic similarity filtering and inline citation binding.',
    architecture: [
      'Structure-Aware Document Parsing',
      'MapReduce Shingling & Cleaning',
      'MinHash / SimHash LSH Pruning',
      'Hybrid Lexical & Vector Index',
      'Passage-Cited Synthesis',
    ],
    tech: ['Python', 'Hadoop', 'MapReduce', 'MinHash / LSH', 'PageRank', 'RAG'],
    category: 'ai-ml',
    chapter: 'Semester 6',
    featured: false,
    visual: '/visuals/document-intelligence.webp',
  },
  {
    slug: 'ai-email-reply',
    title: 'IntelliMail',
    intent: 'Automated correspondence orchestration combining vector thread memory with intent-routed drafting.',
    summary:
      'Built to preserve longitudinal conversational context across multi-turn support threads using semantic embedding retrieval, deterministic workflow routing, and versioned human review.',
    purpose:
      'Compressing repetitive triage latency while retaining editorial control and rollback safety.',
    architecture: [
      'Inbound Webhook Orchestration',
      'Intent Classification Router',
      'Vector Thread Memory Lookup',
      'Context-Conditioned Draft Engine',
      'Versioned Review Workspace',
    ],
    tech: ['React', 'Node.js', 'n8n', 'LangChain', 'Pinecone', 'MongoDB'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/ai-email-reply.webp',
  },
  {
    slug: 'ecc-simulator',
    title: 'ECC Memory Scrubbing Simulator',
    intent: 'Operating-system fault-tolerance instrumentation modeling Hamming SEC-DED codes and patrol scrubbing.',
    summary:
      'Engineered to study how proactive background memory sweeping interacts with single-error-correcting, double-error-detecting parity syndromes under stochastic bit-flip injection.',
    purpose:
      'Preventing latent single-bit upsets from accumulating into unrecoverable double-bit kernel corruption.',
    architecture: [
      'Memory Controller & Parity Encoder',
      'Stochastic Fault Injection Engine',
      'Background Patrol Scrubber',
      'Syndrome Repair & Trap Decoder',
      'Desktop Reliability Telemetry UI',
    ],
    tech: ['Python', 'PySide6', 'Hamming SEC-DED', 'OS Reliability', 'Fault Simulation'],
    category: 'systems',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/ecc-simulator.webp',
  },
  {
    slug: 'ai-firewall',
    title: 'Adaptive AI Firewall',
    intent: 'Hybrid network defense pipeline pairing deterministic packet rules with anomaly-scoring classifiers.',
    summary:
      'Developed during NSTP cybersecurity research to detect polymorphic web-traffic anomalies that evade static signatures while calibrating alert thresholds through operational feedback.',
    purpose:
      'Layering behavioral anomaly inference behind low-overhead rule filtering inside live Linux traffic pipelines.',
    architecture: [
      'Traffic Flow Capture',
      'Linux / Python Feature Extraction',
      'Deterministic Rule Filter',
      'ML Behavioral Anomaly Scorer',
      'Context-Adaptive Threshold Loop',
    ],
    tech: ['Python', 'Linux CLI', 'Scikit-learn', 'Network Traffic Analysis', 'Telemetry Logging'],
    category: 'security',
    chapter: 'NSTP Internship',
    featured: false,
    visual: '/visuals/ai-firewall.webp',
  },
  {
    slug: 'crop-yield',
    title: 'Agronomic Yield Forecaster',
    intent: 'Multi-source environmental regression fusing soil profiles, meteorology, and historical harvest records.',
    summary:
      'Structured around domain-engineered agro-climatic features and cross-validated gradient-boosted ensembles exposed through typed inference endpoints for scenario modeling.',
    purpose:
      'Capturing non-linear soil-moisture and thermal accumulation dynamics across heterogeneous geographies.',
    architecture: [
      'Spatial-Temporal Dataset Join',
      'Agro-Climatic Feature Synthesis',
      'Cross-Validated Ensemble Benchmarking',
      'FastAPI Inference Service',
      'Interactive Scenario Console',
    ],
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'FastAPI', 'React'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/crop-yield.webp',
  },
  {
    slug: 'fifa-analytics',
    title: 'Recruitment Analytics Warehouse',
    intent: 'Large-scale longitudinal data normalization, unsupervised archetype clustering, and scouting BI.',
    summary:
      'Transforms noisy multi-snapshot athletic archives into canonical analytical schemas to uncover tactical role clusters and valuation inefficiencies through interactive visual filtering.',
    purpose:
      'Restoring statistical validity across longitudinal records prior to unsupervised role segmentation.',
    architecture: [
      'Longitudinal Snapshot Deduplication',
      'Schema & Entity Canonicalization',
      'Unsupervised Role Clustering',
      'Interactive Multi-Facet Dash UI',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Plotly Dash', 'Unsupervised Clustering'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/fifa-analytics.webp',
  },
  {
    slug: 'disease-prediction',
    title: 'Bayesian Diagnostic Network',
    intent: 'Directed probabilistic graphical model performing belief propagation under partial clinical evidence.',
    summary:
      'Models conditional dependencies across overlapping symptom topologies to output calibrated posterior differential distributions rather brittle binary decisions.',
    purpose:
      'Quantifying diagnostic uncertainty explicitly as incremental observations enter the graph.',
    architecture: [
      'Directed Causal Graph Topology',
      'Conditional Probability Estimation',
      'Incremental Evidence Conditioning',
      'Posterior Belief Propagation',
    ],
    tech: ['Python', 'Bayesian Networks', 'Probabilistic Graphical Models', 'Inference'],
    category: 'ai-ml',
    chapter: 'Semester 3',
    featured: false,
    visual: '/visuals/disease-prediction.webp',
  },
  {
    slug: 'eventify',
    title: 'Eventify',
    intent: 'Geospatial event discovery and role-gated venture matching platform built on MERN and Leaflet.',
    summary:
      'Synchronizes interactive viewport map clustering with multi-axis facet filtering, automated capacity waitlists, and segmented founder-advisor-investor workspaces.',
    purpose:
      'Unifying geographic community discovery, registration concurrency, and structured venture networking.',
    architecture: [
      'Role-Based Identity & Profiles',
      'Geospatial Pin & Facet Engine',
      'Atomic Registration & Waitlist Queue',
      'Multi-Pane Venture Workspace',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Leaflet.js', 'RBAC'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/eventify.webp',
  },
  {
    slug: 'mobile-cover-store',
    title: 'Custom Cover Studio',
    intent: 'Browser-based vector/raster customization canvas backed by typed relational order fulfillment.',
    summary:
      'Pairs interactive client-side template masking and transform serialization with normalized Prisma/PostgreSQL schemas tracking production through dispatch.',
    purpose:
      'Preserving exact spatial composition metadata from interactive browser canvas to print fulfillment.',
    architecture: [
      'Hardware Cutout Mask Engine',
      'Interactive Layer & Transform Canvas',
      'Design State Serialization',
      'Normalized Relational Fulfillment',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Canvas Composition'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/mobile-cover-store.webp',
  },
  {
    slug: 'iot-dashboard',
    title: 'MQTT Telemetry Fleet Console',
    intent: 'Asynchronous pub/sub sensor ingestion broker with inline threshold evaluation and live stream UI.',
    summary:
      'Decouples high-frequency device heartbeats and environmental telemetry from HTTP polling by evaluating alert rules directly on incoming MQTT topic streams.',
    purpose:
      'Delivering low-overhead fleet observability and immediate excursion alerting over pub/sub transport.',
    architecture: [
      'MQTT Topic Broker Ingestion',
      'Inline Stream Rule Evaluator',
      'Time-Series Document Persistence',
      'Live Telemetry & Alert Console',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'MQTT', 'Stream Processing'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/iot-dashboard.webp',
  },
  {
    slug: 'gmail-chat',
    title: 'Realtime Mobile Messenger',
    intent: 'Cross-platform Flutter messaging client featuring on-device history indexing and cloud push sync.',
    summary:
      'Combines OAuth-verified identity, live Firestore document streams, presence signaling, and a local substring index for zero-latency offline conversation search.',
    purpose:
      'Maintaining instant local search responsiveness alongside synchronized real-time mobile streams.',
    architecture: [
      'Google OAuth Identity Boundary',
      'Realtime Firestore Room Streams',
      'On-Device Inverted Chat Index',
      'Background FCM Push Delivery',
    ],
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'FCM'],
    category: 'mobile',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/gmail-chat.webp',
  },
  {
    slug: 'computer-vision-suite',
    title: 'Vision & Detection Workflows',
    intent: 'Deterministic OpenCV conditioning pipelines and real-time YOLO object localization studies.',
    summary:
      'Establishes reproducible spatial filtering, color-space normalization, and augmentation hygiene supporting downstream medical and real-time detection models.',
    purpose:
      'Eliminating preprocessing drift between training augmentation loops and live frame inference.',
    architecture: [
      'Frame Acquisition & Hygiene',
      'Spatial & Color-Space Conditioning',
      'Augmentation Pipeline',
      'YOLO Localization & Evaluation',
    ],
    tech: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'Image Conditioning'],
    category: 'ai-ml',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/computer-vision-suite.webp',
  },
  {
    slug: 'laptop-store-management',
    title: 'Transactional Commerce ERP',
    intent: 'Layered Java Spring Boot retail backend enforcing ACID inventory consistency and admin analytics.',
    summary:
      'Implements service-level transactional boundaries over relational MySQL schemas alongside dynamic server-rendered catalog filtering and executive stock reporting.',
    purpose:
      'Guaranteeing concurrent checkout and inventory state integrity through strict relational modeling.',
    architecture: [
      'Session & Role Security Layer',
      'Server-Rendered Facet Catalog',
      'ACID Order & Inventory Service',
      'Administrative Reporting Console',
    ],
    tech: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'REST APIs'],
    category: 'full-stack',
    chapter: 'Semester 2',
    featured: false,
    visual: '/visuals/laptop-store-management.webp',
  },
  {
    slug: 'information-security-risk-assessment',
    title: 'Enterprise Security Risk Matrix',
    intent: 'Structured asset-threat-vulnerability modeling and prioritized defense-in-depth control architecture.',
    summary:
      'Maps organizational trust boundaries, attack surfaces, and exposure vectors into an auditable remediation roadmap aligned with enterprise governance.',
    purpose:
      'Translating raw technical vulnerabilities into prioritized residual-risk reduction controls.',
    architecture: [
      'Asset & Trust-Boundary Inventory',
      'Threat & Exposure Correlation',
      'Quantitative Severity Matrix',
      'Defense-in-Depth Control Plan',
    ],
    tech: ['Information Security', 'Threat Modeling', 'Risk Governance', 'Security Controls'],
    category: 'security',
    chapter: 'Semester 3',
    featured: false,
    visual: '/visuals/information-security-risk-assessment.webp',
  },
  {
    slug: 'client-website-development',
    title: 'Production Client Web & CMS',
    intent: 'Accessible, responsive commercial frontend architecture paired with schema-guarded self-serve CMS.',
    summary:
      'Engineered for commercial stakeholders requiring fast cross-device rendering, hardened lead-capture pipelines, and structured content autonomy without layout fragility.',
    purpose:
      'Decoupling day-to-day business content publishing from developer deployment cycles.',
    architecture: [
      'Information Architecture',
      'Accessible Responsive UI System',
      'Schema-Constrained Headless CMS',
      'Spam-Hardened Lead Pipeline',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Headless CMS'],
    category: 'full-stack',
    chapter: 'Client Delivery',
    featured: false,
    visual: '/visuals/client-website-development.webp',
  },
  {
    slug: 'smart-door-monitoring',
    title: 'Access Telemetry Simulator',
    intent: 'Deterministic state-machine UI and event-injection harness for residential access monitoring.',
    summary:
      'Decouples security interface verification from physical lock hardware via controllable event simulation covering bolt states, power decay, and audit trails.',
    purpose:
      'Validating high-trust glanceable security states and edge transitions prior to hardware binding.',
    architecture: [
      'Synthetic Event Injection Harness',
      'Deterministic Lock State Machine',
      'Real-Time Audit Ledger UI',
    ],
    tech: ['TypeScript', 'State Machines', 'Telemetry UX', 'Simulation'],
    category: 'full-stack',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/smart-door-monitoring.webp',
  },
  {
    slug: 'tic-tac-toe',
    title: 'Zero-Heap C & Minimax Engine',
    intent: 'Stack-disciplined procedural C game loop driving an adversarial Minimax search tree in Raylib.',
    summary:
      'Constructed with zero dynamic heap allocation to combine deterministic 60fps native window rendering with exhaustive game-theoretic state evaluation.',
    purpose:
      'Enforcing strict stack-only memory safety across recursive adversarial tree traversal.',
    architecture: [
      'Native Raylib Frame Loop',
      'Stack-Allocated State Array',
      'Recursive Minimax Evaluator',
      'Deterministic State Reset',
    ],
    tech: ['C', 'Raylib', 'Minimax Game Tree', 'Static Memory'],
    category: 'systems',
    chapter: 'Semester 1',
    featured: false,
    visual: '/visuals/tic-tac-toe.webp',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
