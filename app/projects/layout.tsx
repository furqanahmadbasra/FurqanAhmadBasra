import type { Metadata } from 'next';
import {
  getProjectsCollectionJsonLd,
  serializeJsonLd,
  SITE_URL,
} from '@/data/seo';

export const metadata: Metadata = {
  title: 'AI, Distributed Systems & Compiler Projects',
  description:
    'Explore 23 documented AI, RAG, edge-quantization, CRDT distributed web, cybersecurity, and C/C++ compiler systems built by Furqan Ahmad Basra (Furqan Basra).',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: '23 AI, Full-Stack & Systems Projects · Furqan Ahmad Basra',
    description:
      'Complete chronological engineering archive of AI, RAG, distributed CRDT, and compiler projects by Furqan Ahmad Basra.',
    url: `${SITE_URL}/projects`,
    type: 'website',
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const collectionJsonLd = getProjectsCollectionJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      {children}
    </>
  );
}
