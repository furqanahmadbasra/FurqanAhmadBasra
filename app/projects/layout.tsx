import type { Metadata } from 'next';
import {
  getProjectsCollectionJsonLd,
  serializeJsonLd,
  SITE_URL,
} from '@/data/seo';

export const metadata: Metadata = {
  title: 'Complete 23-System Engineering Archive',
  description:
    'Complete chronological archive of 23 Edge AI, Small Language Model, RAG, distributed CRDT web, cybersecurity, and C/C++ compiler systems built by Furqan Ahmad Basra.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: '23 AI, Full-Stack & Systems Projects | Furqan Ahmad Basra',
    description:
      'Complete chronological engineering archive of Edge AI, RAG, distributed CRDT, and compiler projects by Furqan Ahmad Basra.',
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
