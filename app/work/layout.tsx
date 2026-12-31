import type { Metadata } from 'next';
import { SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'Selected Work & Engineering Domain Explorer',
  description:
    'Explore Furqan Ahmad Basra’s 23 engineering case studies filtered across Edge AI & Small Language Models, Compilers & Zero-STL C++, Distributed CRDT Web Systems, and Cybersecurity.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Selected Work by Engineering Domain | Furqan Ahmad Basra',
    description:
      'Filter 23 Edge AI, RAG, distributed CRDT, cybersecurity, and compiler systems by technical track.',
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
