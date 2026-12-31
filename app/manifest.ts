import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Furqan Ahmad Basra - AI Developer & Systems Software Engineer',
    short_name: 'Furqan Basra',
    description:
      'Engineering portfolio of Furqan Ahmad Basra (Furqan Basra): offline Edge AI and SLMs, RAG retrieval engines, distributed CRDT full-stack applications, and C/C++ compiler systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0A',
    theme_color: '#0B0B0A',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
