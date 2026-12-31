export type ProjectCategory = 'ai-ml' | 'full-stack' | 'systems' | 'security' | 'mobile';

export interface Project {
  slug: string;
  title: string;
  year: string;
  intent: string;
  summary: string;
  purpose: string;
  decisions: string[];
  architecture: string[];
  tech: string[];
  category: ProjectCategory;
  chapter: string;
  featured: boolean;
  visual: string;
  proofKind?: 'compiler' | 'barrel-search' | 'crdt' | 'edge-rag' | 'hamming-ecc';
}

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-ml': 'Edge AI, SLMs & RAG',
  'full-stack': 'Distributed & Web Systems',
  systems: 'Compilers & Low-Level C/C++',
  security: 'Cybersecurity & Defense ML',
  mobile: 'Mobile Architecture',
};

export const projects: Project[] = [
  {
    slug: 'ternary-diagnostic',
    title: 'Edge-SLM & Offline Diagnostic AI',
    year: '2026',
    intent: 'Offline multimodal edge inference and distilled compact models built for zero-connectivity hardware.',
    summary:
      'Ongoing final-year research focused on compressing high-capacity diagnostic and Small Language Model pipelines through teacher-student distillation and aggressive low-bitwidth quantization so clinical and local decision support runs completely offline on budget laptops.',
    purpose:
      'Removing cloud dependencies, recurring API cost, and connectivity bottlenecks for rural and edge environments.',
    decisions: [
      'Transformed raw input streams into compact spectral and sequence representations tailored for CPU-bound edge execution.',
      'Trained a compact student architecture via teacher-student knowledge distillation to preserve classification fidelity at a fraction of parameter memory.',
      'Designed an offline-first inference runtime with deterministic local latency and zero external network calls.',
    ],
    architecture: [
      'Local Signal & Stream Conditioning',
      'Compact Spectral / Token Representation',
      'Teacher-Student Knowledge Distillation',
      'Low-Bitwidth Edge Quantization',
      'Offline Decision-Support Runtime',
    ],
    tech: ['Python', 'PyTorch', 'Edge AI', 'Small Language Models', 'Knowledge Distillation', 'Quantized Inference'],
    category: 'ai-ml',
    chapter: 'Final Year Research',
    featured: true,
    visual: '/visuals/ternary-diagnostic.webp',
    proofKind: 'edge-rag',
  },
  {
    slug: 'clutch-ai',
    title: 'Clutch.ai',
    year: '2026',
    intent: 'Intent-gated real-time speech RAG assistant pairing INT8 Whisper transcription with cross-attention reranking.',
    summary:
      'Continuous meeting assistants fail when every casual sentence triggers an expensive LLM lookup. Clutch.ai decouples live Faster-Whisper transcription from vector search using a fast BiLSTM-Attention intent gate, triplet-loss tuned embeddings, and a cross-attention reranker.',
    purpose:
      'Filtering non-question conversational noise in milliseconds before executing retrieval and local QLoRA fallback generation.',
    decisions: [
      'Quantized Faster-Whisper to INT8 with dual-channel voice activity detection so live transcription never starves CPU or GPU memory.',
      'Placed a sequence-level BiLSTM-Attention classifier ahead of ChromaDB so casual speech bypasses retrieval entirely.',
      'Combined contrastive MiniLM bi-encoder recall with cross-attention reranking and a local QLoRA Llama fallback.',
    ],
    architecture: [
      'Dual-Stream Audio & VAD Capture',
      'INT8 Faster-Whisper Transcription',
      'BiLSTM-Attention Intent Gate',
      'Contrastive Vector Recall (ChromaDB)',
      'Cross-Attention Reranker & SLM Synthesis',
    ],
    tech: ['Python', 'PyTorch', 'Faster-Whisper', 'BiLSTM Attention', 'ChromaDB', 'QLoRA / SLMs'],
    category: 'ai-ml',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/clutch-ai.webp',
    proofKind: 'edge-rag',
  },
  {
    slug: 'search-engine',
    title: 'Axion Zero-STL Search Engine',
    year: '2024',
    intent: 'C++ search engine written from scratch without STL containers, indexing 50,000+ documents with sub-50ms query latency.',
    summary:
      'Built every data structure manually in C++ without std::unordered_map or std::vector for core indexing. Uses custom open-addressed hash lexicons, forward document registries, and 64 barrel-partitioned inverted and positional indexes exposed over a C++ Crow HTTP server.',
    purpose:
      'Controlling heap allocation, cache locality, and barrel partition traversal directly in memory for multi-term and phrase queries.',
    decisions: [
      'Replaced standard STL maps with custom FNV-1a open-addressed hash tables to eliminate pointer-chasing node allocations.',
      'Sharded the inverted index into 64 deterministic hash barrels so queries load and intersect only the target posting slices.',
      'Stored word-offset positional lists alongside TF-IDF weights to support exact phrase matching and prefix autocomplete.',
    ],
    architecture: [
      'Streaming Text Tokenizer & Normalizer',
      'Custom Open-Addressed Hash Lexicon',
      'Forward Document Metadata Registry',
      '64-Barrel Sharded Inverted & Positional Index',
      'TF-IDF + Proximity Ranker (Crow C++ API)',
    ],
    tech: ['C++ (Zero-STL)', 'Custom Hash Tables', '64-Barrel Indexing', 'TF-IDF', 'Crow HTTP', 'React'],
    category: 'systems',
    chapter: 'Semester 3',
    featured: true,
    visual: '/visuals/search-engine.webp',
    proofKind: 'barrel-search',
  },
  {
    slug: 'compiler',
    title: 'Mini Compiler & LLVM IR Optimizer',
    year: '2026',
    intent: 'Multi-pass C-subset compiler spanning Flex/Bison LL(1) parsing, semantic scope checking, TAC optimization, and LLVM IR.',
    summary:
      'Implements a complete language lowering toolchain from raw source files to executable bytecode and Clang LLVM IR. Features three Bison grammar frontends, FIRST/FOLLOW and LL(1) table computation, scoped symbol tables, and five composable IR optimization passes.',
    purpose:
      'Eliminating redundant instructions, loop-invariant expressions, and unreachable branches across fixed-point IR passes (1.62x speedup).',
    decisions: [
      'Separated grammar verification (LL(1) parse table & AST construction) cleanly from scoped symbol-table type checking.',
      'Lowered ASTs into explicit Three-Address Code (TAC) basic blocks so optimization passes compose cleanly until fixed-point convergence.',
      'Implemented Constant Folding, Constant Propagation, Loop-Invariant Code Motion, Unreachable Code, and Dead Code Elimination prior to LLVM IR emission.',
    ],
    architecture: [
      'Flex Lexical Scanner',
      'Bison Parsers & LL(1) Table Generator',
      'Scoped Symbol Table & Type Checker',
      '5-Pass Fixed-Point TAC Optimizer',
      'LLVM IR & Custom VM Bytecode Backend',
    ],
    tech: ['C', 'Flex', 'Bison', 'LL(1) Grammars', 'Three-Address Code', 'Clang / LLVM IR'],
    category: 'systems',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/compiler.webp',
    proofKind: 'compiler',
  },
  {
    slug: 'dreamhome',
    title: 'DreamHome CRDT Canvas',
    year: '2026',
    intent: 'Lock-free multi-user 2D spatial architecture canvas synchronized via Lamport logical clocks and LWW CRDTs.',
    summary:
      'Pessimistic object locks ruin collaborative design tools as soon as latency spikes. DreamHome lets multiple users manipulate shared 2D room layouts concurrently on a Konva.js canvas, resolving out-of-order edits deterministically with Lamport timestamps and Last-Writer-Wins CRDT registers.',
    purpose:
      'Guaranteeing eventual state convergence across concurrent or temporarily offline peers with Redis pub/sub and replicated PostgreSQL snapshots.',
    decisions: [
      'Tagged every local property mutation with a monotonically increasing (lamportClock, peerId) tuple for total causal ordering.',
      'Applied optimistic local Konva.js rendering while broadcasting compact delta operations through Socket.IO and Redis.',
      'Persisted periodic compacted CRDT state snapshots to PostgreSQL so reconnecting peers hydrate cleanly without replaying thousands of events.',
    ],
    architecture: [
      'Optimistic Konva.js Scene Graph',
      'Lamport Logical Clock Tagging',
      'Socket.IO & Redis Pub/Sub Relay',
      'Deterministic LWW-Map CRDT Merge',
      'Replicated PostgreSQL State Snapshots',
    ],
    tech: ['TypeScript', 'React', 'Konva.js', 'Socket.IO', 'Lamport Clocks', 'CRDTs', 'Redis', 'PostgreSQL'],
    category: 'full-stack',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/dreamhome.webp',
    proofKind: 'crdt',
  },
  {
    slug: 'flowra',
    title: 'Flowra Agentic Orchestrator',
    year: '2026',
    intent: 'Event-driven engineering workflow agent correlating GitHub commit activity against Slack, Discord, and Jira state.',
    summary:
      'Built across three structured Agile sprints (40 issues, 97 subtasks completed) to bridge the gap between chat standup claims and actual version-control evidence. Ingests webhooks across developer tools, flags status discrepancies, and gates Jira ticket updates behind human approval.',
    purpose:
      'Grounding automated project-management mutations in verifiable commit and pull-request telemetry rather than unverified LLM guesses.',
    decisions: [
      'Normalized heterogeneous GitHub, Slack, Discord, and Jira webhook payloads onto a single idempotent event bus.',
      'Correlated branch/commit diffs against natural-language standup messages before proposing ticket transitions.',
      'Enforced an explicit human-in-the-loop approval boundary prior to writing state mutations back to Jira.',
    ],
    architecture: [
      'Multi-Platform Webhook Intake',
      'Idempotent Event Normalization Bus',
      'Commit-to-Standup Proof Correlator',
      'Blocker & Drift Detection Agent',
      'Human-Approved Jira State Sync',
    ],
    tech: ['Node.js', 'AI Agents', 'REST Webhooks', 'GitHub API', 'Jira API', 'Slack / Discord APIs'],
    category: 'full-stack',
    chapter: 'Semester 6',
    featured: true,
    visual: '/visuals/flowra.webp',
  },
  {
    slug: 'document-intelligence',
    title: 'MapReduce Document Intelligence',
    year: '2026',
    intent: 'Distributed Hadoop MapReduce deduplication and passage-cited hybrid RAG over 50,000+ documents.',
    summary:
      'Large institutional corpora contain heavy near-duplicate noise that poisons vector search. This pipeline runs distributed shingling and MinHash/SimHash Locality-Sensitive Hashing (LSH) in Hadoop MapReduce before indexing clean passages with TF-IDF, PageRank, and inline citation synthesis.',
    purpose:
      'Pruning near-duplicate corpus noise at scale while sustaining sub-50ms ranked passage lookup and cited answers.',
    decisions: [
      'Executed MinHash and SimHash LSH banding inside MapReduce jobs to eliminate redundant document revisions before embedding.',
      'Blended lexical TF-IDF scores with document-graph PageRank authority to surface canonical reference sources.',
      'Bound every generated answer span to explicit source passage IDs to prevent ungrounded hallucination.',
    ],
    architecture: [
      'Structure-Aware Corpus Parser',
      'Hadoop MapReduce Shingling Pipeline',
      'MinHash & SimHash LSH Deduplication',
      'Hybrid TF-IDF + PageRank + Vector Index',
      'Passage-Cited Synthesis Layer',
    ],
    tech: ['Python', 'Hadoop', 'MapReduce', 'MinHash / LSH', 'PageRank', 'Hybrid RAG'],
    category: 'ai-ml',
    chapter: 'Semester 6',
    featured: false,
    visual: '/visuals/document-intelligence.webp',
  },
  {
    slug: 'ai-email-reply',
    title: 'IntelliMail Workflow Engine',
    year: '2025',
    intent: 'Automated email triage and vector thread-memory assistant that cut average response time by 40%.',
    summary:
      'Combines n8n webhook automation, Pinecone thread-history retrieval, and LangChain intent routing inside a React/Node review workspace so multi-turn correspondence retains historical context while preserving human editorial control.',
    purpose:
      'Eliminating repetitive context-hunting across long email threads while keeping humans in control of outbound replies.',
    decisions: [
      'Indexed longitudinal thread history in Pinecone so replies condition on prior commitments rather than only the last message.',
      'Orchestrated intake, classification, and draft routing through modular n8n workflows backed by MongoDB state.',
      'Built a versioned React review desk allowing instant tone edits and rollback before dispatch.',
    ],
    architecture: [
      'Inbound Webhook & n8n Trigger',
      'Intent & Priority Classifier',
      'Pinecone Thread-Memory Retrieval',
      'Context-Conditioned Draft Generator',
      'Versioned Human Review Workspace',
    ],
    tech: ['React', 'Node.js', 'n8n', 'LangChain', 'Pinecone', 'MongoDB'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/ai-email-reply.webp',
  },
  {
    slug: 'ecc-simulator',
    title: 'Hamming ECC Memory Scrubber',
    year: '2025',
    intent: 'OS memory reliability simulator modeling Hamming SEC-DED parity codes and patrol scrubbing under 40% fault rates.',
    summary:
      'Models how operating-system memory controllers protect physical RAM against cosmic-ray and hardware bit flips. Pairs Single-Error-Correcting, Double-Error-Detecting (SEC-DED) Hamming codes with periodic background patrol scrubbing in a PySide6 telemetry console.',
    purpose:
      'Repairing latent single-bit upsets proactively (<1% CPU overhead) before a second bit flip causes unrecoverable kernel panic.',
    decisions: [
      'Encoded data words with interleaved power-of-two Hamming parity bits plus an overall parity bit for double-fault trapping.',
      'Scheduled low-duty-cycle background patrol sweeps that decode syndromes and scrub silent single-bit corruption in place.',
      'Built a stochastic fault-injection harness verifying 100% single-error recovery across aggressive fault-rate sweeps.',
    ],
    architecture: [
      'Hamming SEC-DED Parity Encoder',
      'Stochastic Bit-Flip Injection Harness',
      'Background Patrol Scrubber Loop',
      'Syndrome Repair & Double-Fault Trap',
      'PySide6 Reliability Telemetry UI',
    ],
    tech: ['Python', 'PySide6', 'Hamming SEC-DED', 'OS Memory Reliability', 'Bitwise Simulation'],
    category: 'systems',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/ecc-simulator.webp',
    proofKind: 'hamming-ecc',
  },
  {
    slug: 'ai-firewall',
    title: 'Adaptive AI Firewall',
    year: '2025',
    intent: 'Hybrid Linux network defense pipeline pairing deterministic packet rules with ML anomaly classifiers at NSTP.',
    summary:
      'Built during my AI/ML cybersecurity internship at NUST National Science & Technology Park (Agritech Cybersecurity Zone). Cleaned raw network traffic logs in Linux/Python, benchmarked anomaly and web-attack classifiers, and wired live inference behind deterministic firewall rules.',
    purpose:
      'Catching obfuscated web attacks and traffic anomalies that evade static signature rules while logging actionable telemetry.',
    decisions: [
      'Kept deterministic rule matching on the fast path so known bad packets drop immediately without ML inference cost.',
      'Engineered flow-level statistical features in Python/Linux CLI to score suspicious pass-through traffic for anomalous behavior.',
      'Designed a monitoring and threshold-calibration loop to curb false positives across shifting traffic baselines.',
    ],
    architecture: [
      'Linux Network Traffic Capture',
      'Flow Feature Extraction Pipeline',
      'Fast-Path Deterministic Rule Engine',
      'ML Behavioral Anomaly Classifier',
      'Live Telemetry & Threshold Feedback',
    ],
    tech: ['Python', 'Linux CLI', 'Scikit-learn', 'Network Security', 'Anomaly Detection'],
    category: 'security',
    chapter: 'NSTP Internship',
    featured: false,
    visual: '/visuals/ai-firewall.webp',
  },
  {
    slug: 'crop-yield',
    title: 'Agronomic Yield Forecaster',
    year: '2025',
    intent: 'Multi-source agro-climatic regression merging USDA harvests, weather, and SSURGO soil profiles (R2 = 0.986).',
    summary:
      'Joined county-level USDA yield archives with climate summaries and SSURGO soil properties, engineered domain features (growing degree days, moisture stress, soil quality score), benchmarked 15+ models, and served top ensemble predictions via FastAPI and React.',
    purpose:
      'Translating heterogeneous soil and meteorological variables into calibrated county-level harvest forecasts.',
    decisions: [
      'Synthesized biophysical features (moisture stress index and thermal degree days) rather than feeding raw weather columns.',
      'Benchmarked 15+ regressors (Random Forest, XGBoost, LightGBM, CatBoost) under strict cross-validation and GridSearchCV.',
      'Exposed typed FastAPI scenario endpoints consumed by an interactive React forecasting interface.',
    ],
    architecture: [
      'USDA + Climate + SSURGO Spatial Join',
      'Biophysical Feature Engineering',
      '15-Model Cross-Validated Benchmark',
      'FastAPI Prediction Microservice',
      'React Scenario Explorer',
    ],
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'FastAPI', 'React'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/crop-yield.webp',
  },
  {
    slug: 'fifa-analytics',
    title: '10M-Row Recruitment Analytics',
    year: '2025',
    intent: 'Data engineering pipeline normalizing 10M+ raw scouting records into an unsupervised tactical clustering platform.',
    summary:
      'Cleaned and deduplicated a 10M+ record, 110-column longitudinal FIFA dataset down to a canonical 160,515 x 117 analytical warehouse, applying unsupervised clustering and Plotly Dash visual filtering to uncover undervalued player archetypes.',
    purpose:
      'Eliminating longitudinal snapshot leakage and schema drift prior to statistical scouting and cluster analysis.',
    decisions: [
      'Deduplicated multi-update player snapshots and standardized league/country taxonomies across 10M+ raw entries.',
      'Applied unsupervised clustering over normalized skill vectors to group players by functional on-pitch roles.',
      'Delivered an interactive multi-facet Plotly Dash dashboard filtering growth curves, age, and market value.',
    ],
    architecture: [
      '10M-Row Snapshot Deduplication',
      'Entity & Taxonomy Canonicalization',
      'Unsupervised Tactical Role Clustering',
      'Interactive Plotly Dash BI Console',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Plotly Dash', 'Clustering'],
    category: 'ai-ml',
    chapter: 'Semester 5',
    featured: false,
    visual: '/visuals/fifa-analytics.webp',
  },
  {
    slug: 'disease-prediction',
    title: 'Bayesian Diagnostic Network',
    year: '2024',
    intent: 'Probabilistic graphical model performing belief propagation across 25+ symptoms and 10+ clinical conditions.',
    summary:
      'Models uncertainty explicitly using a directed Bayesian Network with learned conditional probability tables, updating posterior differential rankings dynamically as partial symptom evidence is observed.',
    purpose:
      'Providing calibrated probability distributions under incomplete clinical observations instead of brittle binary rules.',
    decisions: [
      'Structured domain dependencies as a directed acyclic graph over 25+ symptom nodes and 10+ target conditions.',
      'Computed posterior marginal probabilities incrementally via belief propagation as each new symptom is entered.',
      'Visualized differential confidence shifts to make probabilistic reasoning transparent.',
    ],
    architecture: [
      'Symptom-Disease DAG Topology',
      'Conditional Probability Table Estimation',
      'Incremental Evidence Conditioning',
      'Posterior Belief Propagation Ranker',
    ],
    tech: ['Python', 'Bayesian Networks', 'Probabilistic Inference', 'Graphical Models'],
    category: 'ai-ml',
    chapter: 'Semester 3',
    featured: false,
    visual: '/visuals/disease-prediction.webp',
  },
  {
    slug: 'eventify',
    title: 'Eventify Geospatial Platform',
    year: '2025',
    intent: 'MERN and Leaflet geospatial event discovery platform with role-gated founder, advisor, and investor workspaces.',
    summary:
      'Combines interactive Leaflet map viewport filtering with atomic registration waitlists and role-based venture networking dashboards across founders, advisors, and investors.',
    purpose:
      'Unifying geographic event discovery, capacity concurrency, and structured ecosystem introductions.',
    decisions: [
      'Synchronized Leaflet bounding-box map pins with multi-axis category and date filters.',
      'Implemented atomic capacity checks with automatic waitlist promotion when registered seats free up.',
      'Separated founder, advisor, and investor permissions via JWT role-based access control.',
    ],
    architecture: [
      'JWT Role-Based Identity Layer',
      'Leaflet Geospatial Pin & Facet Engine',
      'Atomic Registration & Waitlist Queue',
      'Role-Segmented Venture Dashboards',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Leaflet.js', 'RBAC'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/eventify.webp',
  },
  {
    slug: 'mobile-cover-store',
    title: 'Custom Cover Design Studio',
    year: '2025',
    intent: 'Browser-based hardware-mask customization canvas backed by Prisma and PostgreSQL order fulfillment.',
    summary:
      'Pairs a live client-side layer/transform customization studio (camera cutout masks, image scaling, typography) with normalized PostgreSQL/Prisma schemas tracking print serialization through dispatch.',
    purpose:
      'Preserving exact spatial transform coordinates from the customer browser canvas to fulfillment production.',
    decisions: [
      'Modeled per-device camera and chassis masks as vector overlays constraining user artwork transforms.',
      'Serialized deterministic layer state JSON into normalized Prisma/PostgreSQL order line items.',
      'Built an administrative fulfillment queue rendering exact print-ready composition specs.',
    ],
    architecture: [
      'Device Cutout Mask Overlay Engine',
      'Interactive Transform & Layer Canvas',
      'Deterministic Design JSON Serializer',
      'Prisma / PostgreSQL Fulfillment Pipeline',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'HTML5 Canvas'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/mobile-cover-store.webp',
  },
  {
    slug: 'iot-dashboard',
    title: 'MQTT Telemetry Fleet Console',
    year: '2025',
    intent: 'Asynchronous MQTT pub/sub sensor ingestion pipeline with inline threshold alerting and live React streams.',
    summary:
      'Replaces wasteful HTTP sensor polling with a persistent MQTT broker ingestion service in Node.js, evaluating excursion rules inline before persisting time-series documents and pushing live UI updates.',
    purpose:
      'Sustaining low-overhead IoT fleet observability and sub-second threshold alerts.',
    decisions: [
      'Decoupled high-frequency sensor heartbeats via MQTT topic hierarchies rather than REST polling.',
      'Evaluated threshold breach rules inline on the ingestion stream for immediate excursion flagging.',
      'Indexed time-windowed sensor payloads in MongoDB for historical trend inspection.',
    ],
    architecture: [
      'MQTT Topic Broker Ingestion',
      'Inline Stream Threshold Evaluator',
      'Time-Series MongoDB Persistence',
      'Live Fleet & Excursion Console',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'MQTT', 'Stream Processing'],
    category: 'full-stack',
    chapter: 'Semester 4',
    featured: false,
    visual: '/visuals/iot-dashboard.webp',
  },
  {
    slug: 'gmail-chat',
    title: 'Realtime Flutter Messenger',
    year: '2025',
    intent: 'Cross-platform Flutter messaging app combining Google OAuth, Firestore streams, and on-device chat indexing.',
    summary:
      'Delivers synchronized real-time mobile messaging backed by Firebase Auth, Firestore live listeners, FCM background push delivery, and an on-device local index for instant conversation search.',
    purpose:
      'Pairing cloud-synchronized chat presence with zero-latency local message history lookup.',
    decisions: [
      'Authenticated users strictly via verified Google OAuth identities mapped to Firestore security rules.',
      'Maintained a lightweight on-device message index so substring search executes instantaneously offline.',
      'Integrated Firebase Cloud Messaging background handlers for reliable delivery state.',
    ],
    architecture: [
      'Google OAuth Identity Boundary',
      'Firestore Realtime Room Listeners',
      'On-Device Local Substring Index',
      'FCM Push Notification Pipeline',
    ],
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'FCM'],
    category: 'mobile',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/gmail-chat.webp',
  },
  {
    slug: 'computer-vision-suite',
    title: 'OpenCV & YOLO Vision Suite',
    year: '2025',
    intent: 'Reproducible OpenCV spatial conditioning pipelines and real-time YOLO object localization workflows.',
    summary:
      'Standardizes frame normalization, denoising, augmentation hygiene, and real-time YOLO bounding-box evaluation across medical and live-camera detection experiments.',
    purpose:
      'Eliminating preprocessing drift between offline training datasets and live inference streams.',
    decisions: [
      'Unified color-space conversion and spatial filtering transforms across training and live video capture.',
      'Automated dataset annotation hygiene and class-balance checks prior to YOLO fine-tuning.',
      'Benchmarked precision-recall tradeoffs under real-time frame-rate constraints.',
    ],
    architecture: [
      'Frame Capture & Dataset Hygiene',
      'Deterministic OpenCV Conditioning',
      'Augmentation & Class-Balance Loop',
      'YOLO Localization & Frame Benchmark',
    ],
    tech: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'Computer Vision'],
    category: 'ai-ml',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/computer-vision-suite.webp',
  },
  {
    slug: 'laptop-store-management',
    title: 'Spring Boot Commerce ERP',
    year: '2024',
    intent: 'Layered Java Spring Boot and MySQL retail ERP enforcing ACID inventory transactions and executive reporting.',
    summary:
      'Implements controller-service-repository separation in Java Spring Boot over normalized MySQL tables, guaranteeing concurrent checkout stock integrity alongside server-rendered catalog filtering.',
    purpose:
      'Preventing inventory oversell and race conditions through relational ACID transaction boundaries.',
    decisions: [
      'Wrapped order creation and SKU stock decrements inside strict transactional service methods.',
      'Normalized product specifications, supplier batches, and customer orders in MySQL.',
      'Built role-protected administrative inventory and revenue reporting views.',
    ],
    architecture: [
      'Role & Session Security Filter',
      'Multi-Attribute Catalog Query Layer',
      'ACID Transactional Order & Stock Service',
      'MySQL Relational Ledger & Admin Console',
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
    year: '2024',
    intent: 'Quantitative asset-threat-vulnerability audit and prioritized defense-in-depth control architecture.',
    summary:
      'Conducted a structured enterprise security assessment mapping critical data assets, trust boundaries, exposure vectors, and likelihood-impact scores into a prioritized mitigation roadmap.',
    purpose:
      'Converting raw technical vulnerabilities into an auditable, risk-ranked engineering remediation plan.',
    decisions: [
      'Cataloged asset criticality and trust-boundary crossings before enumerating threat vectors.',
      'Scored exposures quantitatively (likelihood x impact) to rank engineering remediation ROI.',
      'Specified layered technical and operational controls to verify residual-risk reduction.',
    ],
    architecture: [
      'Asset & Trust-Boundary Inventory',
      'Threat & Vulnerability Correlation',
      'Quantitative Likelihood x Impact Register',
      'Defense-in-Depth Remediation Plan',
    ],
    tech: ['Information Security', 'Threat Modeling', 'Risk Register', 'Security Controls'],
    category: 'security',
    chapter: 'Semester 3',
    featured: false,
    visual: '/visuals/information-security-risk-assessment.webp',
  },
  {
    slug: 'client-website-development',
    title: 'Production Client Web & CMS',
    year: '2026',
    intent: 'Responsive commercial Next.js web platforms paired with schema-guarded CMS editing and hardened lead pipelines.',
    summary:
      'Delivered tailored production web presences for freelance clients, focusing on fast Core Web Vitals, accessible cross-device layouts, spam-protected inquiry flows, and non-technical content autonomy.',
    purpose:
      'Allowing commercial teams to publish structured updates safely without breaking typography or layout rhythm.',
    decisions: [
      'Constrained CMS fields with strict schemas so client edits never fracture responsive grids.',
      'Hardened contact and lead-capture endpoints with server-side validation and spam filtering.',
      'Optimized asset loading and semantic HTML for accessibility and search visibility.',
    ],
    architecture: [
      'Conversion & Content Architecture',
      'Responsive Accessible Next.js UI',
      'Schema-Guarded CMS Content Layer',
      'Validated & Spam-Hardened Lead Flow',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Headless CMS'],
    category: 'full-stack',
    chapter: 'Client Delivery',
    featured: false,
    visual: '/visuals/client-website-development.webp',
  },
  {
    slug: 'smart-door-monitoring',
    title: 'Access State-Machine Simulator',
    year: '2025',
    intent: 'Deterministic finite-state machine and synthetic event harness for smart-lock telemetry monitoring.',
    summary:
      'Models physical door, bolt, tamper, and battery-decay transitions inside a deterministic TypeScript finite-state machine so security monitoring interfaces can be stress-tested prior to hardware binding.',
    purpose:
      'Verifying illegal state rejection and alert clarity across edge-case hardware event sequences.',
    decisions: [
      'Encoded lock transitions as an explicit finite-state machine rejecting invalid physical sequences.',
      'Built an interactive fault and tamper injection bar to test high-priority alert surfacing.',
      'Logged every state transition into an immutable chronological audit feed.',
    ],
    architecture: [
      'Synthetic Sensor Event Harness',
      'Deterministic Lock Finite-State Machine',
      'Chronological Security Audit Ledger',
    ],
    tech: ['TypeScript', 'Finite-State Machines', 'Telemetry UI', 'Simulation'],
    category: 'full-stack',
    chapter: 'Independent Build',
    featured: false,
    visual: '/visuals/smart-door-monitoring.webp',
  },
  {
    slug: 'tic-tac-toe',
    title: 'Zero-Heap C & Minimax Engine',
    year: '2023',
    intent: 'Stack-only procedural C game loop driving an unbeatable Minimax search tree at 60fps in Raylib.',
    summary:
      'My first Semester 1 systems project in C: zero dynamic heap allocations, deterministic 60fps native window rendering via Raylib, and a recursive Minimax game-tree solver.',
    purpose:
      'Mastering stack memory discipline, native frame loops, and recursive adversarial search in raw C.',
    decisions: [
      'Represented board states in fixed stack arrays with zero malloc/free churn across recursive tree search.',
      'Separated pure game-state evaluation cleanly from the 60fps Raylib drawing loop.',
      'Implemented exhaustive terminal-state scoring so single-player AI plays optimally.',
    ],
    architecture: [
      '60fps Native Raylib Frame Loop',
      'Stack-Allocated Board Representation',
      'Recursive Minimax Game-Tree Solver',
      'Deterministic Match State Reset',
    ],
    tech: ['C', 'Raylib', 'Minimax Algorithm', 'Stack Memory'],
    category: 'systems',
    chapter: 'Semester 1',
    featured: false,
    visual: '/visuals/tic-tac-toe.webp',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
