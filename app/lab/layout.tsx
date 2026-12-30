import type { Metadata } from 'next';
import { SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'Interactive Edge-AI Quantization & 3D Systems Lab',
  description:
    'Interactive 3D Rubik’s state engine, ternary {-1, 0, +1} neural weight quantization lattice, and active AI & systems research notes by Furqan Ahmad Basra.',
  alternates: {
    canonical: '/lab',
  },
  openGraph: {
    title: 'Interactive AI & Systems Lab · Furqan Ahmad Basra',
    description:
      'Explore 3D discrete state permutations, ternary neural quantization, and active AI research inquiries.',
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
