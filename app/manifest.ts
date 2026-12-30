import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Furqan Ahmad Basra — AI Developer & Systems Software Engineer',
    short_name: 'Furqan Basra',
    description:
      'Engineering portfolio of Furqan Ahmad Basra (Furqan Basra): quantized edge AI, RAG retrieval engines, distributed CRDT full-stack applications, and C/C++ compiler systems.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07080B',
    theme_color: '#07080B',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
