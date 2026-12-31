import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { certifications } from '@/data/certifications';
import { experience } from '@/data/experience';
import {
  capabilityConstellations,
  chaptersOfJourney,
  engineeringPrinciples,
} from '@/data/story';
import { SITE_URL } from '@/data/seo';

export const metadata: Metadata = {
  title: 'Engineering Story & Biography',
  description:
    'How Furqan Ahmad Basra went from building zero-STL C++ search barrels and LLVM IR compilers at NUST Islamabad to shipping distributed CRDTs, NSTP AI firewall detectors, and offline Edge AI & SLMs.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'Story & Engineering Trajectory | Furqan Ahmad Basra',
    description:
      'Education at NUST Islamabad, AI cybersecurity internship at NSTP, freelance client practice, and first-principles engineering philosophy.',
    url: `${SITE_URL}/about`,
    type: 'profile',
  },
};

const CORE_COURSEWORK = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Compiler Construction',
  'Operating Systems',
  'Big Data Analytics',
  'Data Structures & Algorithms',
  'Database Systems',
  'Computer Networks',
  'Statistical Analysis',
];

const CURRENT_RESEARCH_BENCH = [
  {
    topic: 'Offline Edge AI & Small Language Models (SLMs)',
    detail:
      'Compressing high-capacity diagnostic and language teachers into low-bitwidth student runtimes capable of deterministic local execution without cloud GPUs.',
  },
  {
    topic: 'Parameter-Efficient Post-Training (LoRA / QLoRA)',
    detail:
      'Adapting compact open-weight models for domain-specific retrieval synthesis, structured tool invocation, and local fallback execution.',
  },
  {
    topic: 'Deterministic Guardrails Around Probabilistic Systems',
    detail:
      'Combining fast sequence classifiers, locality-sensitive hashing deduplication, and human-in-the-loop state commits so AI workflows behave predictably.',
  },
];

export default function AboutPage() {
  return (
    <div className="canvas-shell">
      <SiteNav />

      <main>
        {/* =================================================================
            HERO - BIOGRAPHY & PORTRAIT SPLIT
            ================================================================= */}
        <section className="hero-block rule-bottom">
          <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="rail-label m-0">Biography &amp; Trajectory</p>
              <h1 className="heading-hero max-w-3xl m-0">
                I learn how systems work by building the layer underneath them first.
              </h1>
              <div className="space-y-4 prose-body">
                <p className="m-0">
                  I am Furqan Ahmad Basra, a final-year Computer Science student at the National University of Sciences and Technology (NUST) in Islamabad, Pakistan, and an independent AI and full-stack software engineer.
                </p>
                <p className="m-0">
                  Over the past four years, my work has moved deliberately across two tracks that usually live in separate silos. On one side, I enjoy low-level mechanics: writing a 64-barrel C++ search engine without STL containers, lowering C-like grammars through five Three-Address Code optimization passes into Clang LLVM IR, and simulating Hamming SEC-DED patrol scrubbing against memory bit flips.
                </p>
                <p className="m-0">
                  On the other side, I ship applied intelligence and distributed web products: intent-gated speech RAG assistants, Lamport-clock CRDT collaborative canvases, behavioral network anomaly detectors built at NSTP, and ongoing research into offline Edge AI and distilled Small Language Models.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/work" className="btn-primary">
                  <span>Inspect 23 shipped systems</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  <span>Get in touch</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <figure className="m-0 surface-panel overflow-hidden p-3 space-y-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[var(--bg-subtle)]">
                  <Image
                    src="/your_picture.jpeg"
                    alt="Furqan Ahmad Basra at NUST Islamabad"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-1 flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
                  <span>Furqan Ahmad Basra</span>
                  <span>Islamabad, PK</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* =================================================================
            4-STAGE EVOLUTION TIMELINE
            ================================================================= */}
        <section className="section-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-1.5">
                <span className="rail-label block">Four-Year Arc</span>
                <p className="text-xs text-[var(--ink-muted)] m-0">
                  From Semester 1 C pointers to distilled Edge AI.
                </p>
              </div>
            </aside>

            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {chaptersOfJourney.map((ch) => (
                <div
                  key={ch.period}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-3 font-mono-tech text-xs text-[var(--accent)]">
                    {ch.period}
                  </div>
                  <div className="sm:col-span-9 space-y-2">
                    <h2 className="heading-title m-0">{ch.heading}</h2>
                    <p className="prose-body text-sm m-0">{ch.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            EXPERIENCE & EDUCATION LEDGER
            ================================================================= */}
        <section className="section-block rule-bottom bg-[var(--bg-subtle)]">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-1.5">
                <span className="rail-label block">Experience &amp; Education</span>
                <p className="text-xs text-[var(--ink-muted)] m-0">
                  Production delivery, cybersecurity R&amp;D, and academic rigor.
                </p>
              </div>
            </aside>

            <div className="space-y-6">
              {experience.map((item) => (
                <article key={item.id} className="surface-panel p-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h2 className="heading-title m-0">{item.title}</h2>
                      <p className="text-sm text-[var(--ink-secondary)] m-0 mt-0.5">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.timestamp}
                    </span>
                  </div>

                  <p className="prose-body text-sm m-0">{item.summary}</p>

                  <ul className="m-0 pl-4 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.stack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            ENGINEERING PRINCIPLES & CURRENT RESEARCH BENCH
            ================================================================= */}
        <section className="section-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-1.5">
                <span className="rail-label block">How I Work</span>
              </div>
            </aside>

            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="heading-chapter m-0">Operating principles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {engineeringPrinciples.map((p) => (
                    <div
                      key={p.title}
                      className="surface-subtle p-5 space-y-2.5"
                    >
                      <h3 className="text-sm font-medium text-[var(--ink-primary)] m-0">
                        {p.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-[var(--ink-secondary)] m-0">
                        {p.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5 pt-8 rule-top">
                <h2 className="heading-chapter m-0">Now exploring</h2>
                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {CURRENT_RESEARCH_BENCH.map((row) => (
                    <div
                      key={row.topic}
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6"
                    >
                      <div className="md:col-span-4 text-sm font-medium text-[var(--ink-primary)]">
                        {row.topic}
                      </div>
                      <div className="md:col-span-8 text-sm text-[var(--ink-secondary)]">
                        {row.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            ACADEMIC COURSEWORK, CERTIFICATIONS & FULL TOOLING
            ================================================================= */}
        <section className="section-block">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Foundations &amp; Credentials</span>
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
                >
                  <span>Test interactive lab</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h2 className="heading-title m-0">NUST CS Core Coursework</h2>
                  <div className="flex flex-wrap gap-1.5">
                    {CORE_COURSEWORK.map((course) => (
                      <span key={course} className="tech-chip">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="heading-title m-0">Verified Certifications</h2>
                  <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {certifications.map((cert) => (
                      <div
                        key={cert.title}
                        className="py-2.5 flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="font-medium text-[var(--ink-primary)]">
                          {cert.title}
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--ink-muted)] shrink-0">
                          {cert.issuer} · {cert.platform}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {capabilityConstellations.map((cat) => (
                  <div key={cat.name} className="surface-panel p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium text-[var(--ink-primary)] m-0">
                        {cat.name}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((skill) => (
                        <span key={skill} className="tech-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
