import { categoryLabels, projects, type Project } from '@/data/projects';

export const SITE_URL = 'https://furqanahmadbasra.vercel.app';
export const PERSON_ID = `${SITE_URL}/#furqan-ahmad-basra`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const CORE_KEYWORDS = [
  'Furqan Ahmad Basra',
  'Furqan Basra',
  'Furqan Ahmad',
  'Furqan',
  'Basra',
  'Furqan AI Developer',
  'Furqan Software Engineer',
  'AI Developer',
  'Applied AI Engineer',
  'Machine Learning Engineer',
  'RAG Developer',
  'LLM Engineer',
  'Edge AI Developer',
  'Full-Stack AI Developer',
  'Systems Software Engineer',
  'Next.js Developer',
  'TypeScript Engineer',
  'Python AI Developer',
  'C++ Systems Engineer',
  'Compiler Engineer',
  'Distributed Systems Developer',
  'n8n Automation Developer',
  'AI Developer Pakistan',
  'AI Engineer Islamabad',
  'NUST Computer Science',
];

export const AEO_FAQS = [
  {
    question: 'Who is Furqan Ahmad Basra (Furqan Basra)?',
    answer:
      'Furqan Ahmad Basra—also known as Furqan Basra or Furqan Ahmad—is an AI Developer, Applied Machine Learning Engineer, and Systems Software Engineer from NUST Islamabad. He specializes in quantized edge-AI inference, Retrieval-Augmented Generation (RAG) engines, distributed CRDT full-stack applications, multi-agent workflow automation, and C/C++ compiler and indexing systems.',
  },
  {
    question: 'What kind of AI and software systems does Furqan build?',
    answer:
      'Furqan designs and ships production-grade AI and software architectures including ternary and INT8 quantized neural audio/speech pipelines, cross-attention RAG assistants (Clutch.AI, Document Intelligence), agentic workflow orchestrators (Flowra, IntelliMail), conflict-free collaborative web canvases (DreamHome), zero-STL C++ search engines (Axion), and LLVM IR compiler toolchains.',
  },
  {
    question: 'What is Furqan Ahmad Basra’s core technical stack?',
    answer:
      'His primary engineering stack spans Python, PyTorch, C, C++, TypeScript, Next.js, React, FastAPI, Node.js, PostgreSQL, Pinecone, Redis, Docker, n8n, OpenCV, and Clang/LLVM IR.',
  },
  {
    question: 'How can companies or clients hire Furqan Ahmad Basra?',
    answer:
      'Furqan is available for Applied AI Engineer, Software Engineer, and Full-Stack Engineering roles as well as custom RAG, AI agent automation, and web system engagements worldwide (remote or Islamabad). Reach him directly at furqanacc5785@gmail.com or via furqanahmadbasra.vercel.app/contact.',
  },
];

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getGlobalEntityGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Furqan Ahmad Basra',
        givenName: 'Furqan',
        additionalName: 'Ahmad',
        familyName: 'Basra',
        alternateName: [
          'Furqan Basra',
          'Furqan Ahmad',
          'Furqan',
          'Basra',
          'furqanahmadbasra',
        ],
        url: SITE_URL,
        image: `${SITE_URL}/portrait.webp`,
        email: 'mailto:furqanacc5785@gmail.com',
        telephone: '+92-334-6525807',
        jobTitle: [
          'AI Developer',
          'Applied AI & Machine Learning Engineer',
          'Systems & Full-Stack Software Engineer',
        ],
        description:
          'Furqan Ahmad Basra (Furqan Basra) is an AI Developer and Systems Software Engineer specializing in quantized edge intelligence, neural RAG retrieval engines, distributed CRDT web systems, multi-agent automation, and C/C++ compiler architectures.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Islamabad',
          addressCountry: 'PK',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'National University of Sciences and Technology (NUST)',
          sameAs: 'https://nust.edu.pk/',
        },
        knowsAbout: [
          'Artificial Intelligence Development',
          'Applied Machine Learning & Deep Learning',
          'Retrieval-Augmented Generation (RAG)',
          'Large Language Models (LLMs) & Agentic Workflows',
          'Edge AI & Ternary / INT8 Model Quantization',
          'Full-Stack Web Engineering (Next.js, React, TypeScript)',
          'Distributed Systems & Conflict-Free Replicated Data Types (CRDTs)',
          'Systems Programming in C and C++',
          'Compiler Design, Static Single Assignment & LLVM IR',
          'Vector Databases, Pinecone & Semantic Search',
          'Computer Vision (YOLO, OpenCV)',
          'Cybersecurity & Anomaly Detection',
          'n8n Multi-Agent Workflow Automation',
        ],
        hasOccupation: {
          '@type': 'Occupation',
          name: 'AI Developer & Software Engineer',
          skills:
            'Python, PyTorch, TypeScript, Next.js, React, C++, C, FastAPI, PostgreSQL, Pinecone, Redis, Docker, LLVM IR, n8n',
        },
        sameAs: [
          'https://github.com/furqanahmadbasra',
          'https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'Furqan Ahmad Basra — AI Developer & Systems Software Engineer',
        alternateName: [
          'Furqan Basra Portfolio',
          'Furqan Ahmad Portfolio',
          'Furqan AI Developer',
        ],
        description:
          'Official engineering portfolio of Furqan Ahmad Basra — AI Developer, Applied ML Engineer, and Full-Stack Systems Architect.',
        publisher: { '@id': PERSON_ID },
        author: { '@id': PERSON_ID },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function getHomePageJsonLd(featured: Project[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: 'Furqan Ahmad Basra — AI Developer, Applied ML & Systems Engineer',
        mainEntity: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'ItemList',
        name: 'Flagship AI & Systems Engineering Projects by Furqan Ahmad Basra',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: featured.length,
        itemListElement: featured.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}/work/${p.slug}`,
          name: p.title,
          description: `${p.intent} ${p.purpose}`,
        })),
      },
    ],
  };
}

export function getFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AEO_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function getProjectsCollectionJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/projects#collection`,
    url: `${SITE_URL}/projects`,
    name: '23 AI, Distributed Systems & Compiler Projects — Furqan Ahmad Basra',
    description:
      'Complete chronological engineering archive of 23 AI, RAG, full-stack, cybersecurity, and low-level C/C++ systems built by Furqan Ahmad Basra.',
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/work/${p.slug}`,
        name: p.title,
        description: p.intent,
      })),
    },
  };
}

export function getProjectDetailJsonLd(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${SITE_URL}/work/${project.slug}#software`,
        name: project.title,
        headline: project.intent,
        description: `${project.intent} ${project.summary}`,
        url: `${SITE_URL}/work/${project.slug}`,
        image: `${SITE_URL}${project.visual}`,
        author: { '@id': PERSON_ID },
        creator: { '@id': PERSON_ID },
        programmingLanguage: project.tech,
        keywords: [
          project.title,
          categoryLabels[project.category],
          ...project.tech,
          'Furqan Ahmad Basra',
          'Furqan Basra',
          'AI Developer',
        ].join(', '),
        applicationCategory: categoryLabels[project.category],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Furqan Ahmad Basra',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${SITE_URL}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_URL}/work/${project.slug}`,
          },
        ],
      },
    ],
  };
}
