import type { Metadata } from 'next';
import { PERSON_ID, serializeJsonLd, SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'Contact & Hire Furqan Ahmad Basra — AI Developer & Software Engineer',
  description:
    'Get in touch with Furqan Ahmad Basra (Furqan Basra) for Applied AI Engineer, Software Engineer, and Full-Stack roles, or custom RAG, n8n workflow, and web architecture builds.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Furqan Ahmad Basra — AI Developer & Systems Engineer',
    description:
      'Available for Applied AI, Software Engineering, and Full-Stack roles worldwide from Islamabad.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#contact`,
    url: `${SITE_URL}/contact`,
    name: 'Contact Furqan Ahmad Basra — AI Developer & Software Engineer',
    mainEntity: { '@id': PERSON_ID },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactJsonLd) }}
      />
      {children}
    </>
  );
}
