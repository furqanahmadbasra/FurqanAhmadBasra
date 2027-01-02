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
  'Edge AI Engineer',
  'Small Language Models Developer',
  'Machine Learning Engineer',
  'RAG Developer',
  'LLM Engineer',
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
      'I’m a computer science student at NUST in Islamabad. My projects include C++ search, compilers, and applied machine learning.',
  },
  {
    question: 'What kind of AI and software systems does Furqan build?',
    answer:
      'I’ve worked on a C++ search engine, a shared editor that syncs offline changes, and a speech assistant that searches documents when it detects a question.',
  },
  {
    question: 'What is Furqan Ahmad Basra’s core technical stack?',
    answer:
      'I use C and C++ for systems projects, Python and PyTorch for machine learning, and TypeScript for web applications.',
  },
  {
    question: 'How can companies or clients hire Furqan Ahmad Basra?',
    answer:
      'I’m open to software engineering and applied AI roles, as well as freelance projects. Use the contact page to reach me.',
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
          'Applied AI & Edge ML Engineer',
          'Systems & Full-Stack Software Engineer',
        ],
        description:
          'Furqan Ahmad Basra (Furqan Basra) is an AI Developer and Systems Software Engineer specializing in offline Edge AI and Small Language Models (SLMs), neural RAG retrieval engines, distributed CRDT web systems, workflow automation, and C/C++ compiler architectures.',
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
          'Edge AI & Small Language Models (SLMs)',
          'Knowledge Distillation & Model Quantization',
          'Retrieval-Augmented Generation (RAG)',
          'Large Language Models (LLMs) & LoRA / QLoRA',
          'Full-Stack Web Engineering (Next.js, React, TypeScript)',
          'Distributed Systems & Conflict-Free Replicated Data Types (CRDTs)',
          'Systems Programming in C and C++',
          'Compiler Design, Three-Address Code & LLVM IR',
          'Vector Databases, Pinecone & ChromaDB',
          'Computer Vision (YOLO, OpenCV)',
          'Cybersecurity & Network Anomaly Detection',
          'n8n Multi-Agent Workflow Automation',
        ],
        hasOccupation: {
          '@type': 'Occupation',
          name: 'AI Developer & Software Engineer',
          skills:
            'Python, PyTorch, TypeScript, Next.js, React, C++, C, FastAPI, PostgreSQL, Pinecone, ChromaDB, Redis, Docker, LLVM IR, n8n',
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
        name: 'Furqan Ahmad Basra - AI Developer & Systems Software Engineer',
        alternateName: [
          'Furqan Basra Portfolio',
          'Furqan Ahmad Portfolio',
          'Furqan AI Developer',
        ],
        description:
          'Official engineering portfolio of Furqan Ahmad Basra: offline Edge AI and SLMs, RAG engines, distributed CRDT systems, and C/C++ compilers.',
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
        name: 'Furqan Ahmad Basra - AI Developer, Systems & Applied ML Engineer',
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
    name: '23 AI, Distributed Systems & Compiler Projects - Furqan Ahmad Basra',
    description:
      'Complete engineering archive of 23 Edge AI, RAG, full-stack CRDT, cybersecurity, and low-level C/C++ systems built by Furqan Ahmad Basra.',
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
        ...(project.visual ? { image: `${SITE_URL}${project.visual}` } : {}),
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
            name: 'Work',
            item: `${SITE_URL}/work`,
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
