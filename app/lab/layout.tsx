import type { Metadata } from 'next';
import { SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'Interactive Systems & Edge-AI Playground',
  description:
    'Run live C-to-LLVM IR optimization passes, inspect 64-barrel zero-STL C++ search sharding, simulate Lamport CRDT network partitions, inject Hamming SEC-DED RAM bit flips, and permute a 3D state cube.',
  alternates: {
    canonical: '/lab',
  },
  openGraph: {
    title: 'Interactive Systems & Edge-AI Lab | Furqan Ahmad Basra',
    description:
      'Hands-on browser simulations of compiler IR optimization, zero-STL barrel indexing, CRDT synchronization, ECC memory scrubbing, and 3D discrete state permutations.',
    url: `${SITE_URL}/lab`,
    type: 'website',
  },
};

export default function LabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
