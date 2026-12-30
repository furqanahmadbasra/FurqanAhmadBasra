import type { Metadata } from 'next';
import { SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'AI, Systems & Full-Stack Engineering Explorer',
  description:
    'Filter Furqan Ahmad Basra’s 23 engineering builds across AI & Signal Inference, Distributed & Web Systems, Compilers & Low-Level C/C++, Defensive Intelligence, and Mobile Architecture.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Explore Systems by Engineering Domain · Furqan Ahmad Basra',
    description:
      'Filter 23 AI, RAG, distributed CRDT, cybersecurity, and compiler systems by technical track.',
    url: `${SITE_URL}/work`,
    type: 'website',
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
