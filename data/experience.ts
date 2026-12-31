export interface ExperienceEntry {
  id: string;
  timestamp: string;
  title: string;
  organization: string;
  location: string;
  status: 'CURRENT' | 'COMPLETED';
  summary: string;
  details: string[];
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'freelance-ai',
    timestamp: 'Jan 2026 - Present',
    title: 'Freelance AI, Web & Automation Developer',
    organization: 'Independent Client Practice',
    location: 'Islamabad & Remote',
    status: 'CURRENT',
    summary:
      'Partnering directly with founders and business teams to ship retrieval-grounded AI tools, multi-step workflow automations, and fast commercial web applications.',
    details: [
      'Architected custom RAG assistants and internal knowledge chatbots that ground responses in client documents rather than generic prompts.',
      'Built end-to-end n8n automation and Python ETL pipelines connecting webhooks, vector stores, CRMs, and operational reporting dashboards.',
      'Delivered accessible, responsive Next.js and TypeScript web platforms with schema-guarded CMS workflows and spam-hardened lead capture.',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'n8n', 'Pinecone', 'Tailwind CSS'],
  },
  {
    id: 'nstp-internship',
    timestamp: 'Jun 2025 - Aug 2025',
    title: 'AI / ML Cybersecurity Intern',
    organization: 'Agritech Cybersecurity Zone (NSTP, NUST)',
    location: 'Islamabad, Pakistan',
    status: 'COMPLETED',
    summary:
      'Worked on hybrid AI-assisted firewall pipelines combining fast deterministic packet rules with trained behavioral anomaly classifiers.',
    details: [
      'Processed, cleaned, and engineered flow-level features over large network traffic datasets using Python and Linux command-line tooling.',
      'Trained and benchmarked supervised and anomaly-detection models to catch polymorphic web attacks that bypass static signature rules.',
      'Integrated ML scoring and live telemetry logging alongside firewall rule engines, proposing context-adaptive alert thresholds to reduce false positives.',
    ],
    stack: ['Python', 'Linux CLI', 'Scikit-learn', 'Network Traffic Analysis', 'Firewall Telemetry'],
  },
  {
    id: 'nust-education',
    timestamp: 'Sep 2023 - Jun 2027',
    title: 'Bachelor of Science in Computer Science',
    organization: 'National University of Sciences and Technology (NUST)',
    location: 'Islamabad, Pakistan',
    status: 'CURRENT',
    summary:
      'Final-year CS undergraduate (CGPA 3.21 / 4.00) specializing in Systems Engineering, Compiler Construction, Distributed Computing, and Offline Edge AI & Small Language Models.',
    details: [
      'Final Year Research: Developing offline multimodal Edge AI and distilled compact models engineered for low-cost hardware without internet access.',
      'Systems & Architecture Depth: Built a zero-STL C++ search engine (<50ms on 50k+ docs), a 5-pass C-to-LLVM IR compiler (1.62x speedup), and an OS Hamming SEC-DED memory scrubber.',
      'Core Coursework: Artificial Intelligence, Deep Learning, Machine Learning, Big Data Analytics, Compiler Construction, Operating Systems, Database Systems, Computer Networks, and Data Structures & Algorithms.',
    ],
    stack: ['C / C++', 'PyTorch', 'LLVM IR', 'Distributed CRDTs', 'Hadoop MapReduce', 'PostgreSQL'],
  },
];
