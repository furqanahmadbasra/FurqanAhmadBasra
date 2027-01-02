import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { CompilerPassProof } from '@/components/proofs/CompilerPassProof';
import { BarrelSearchProof } from '@/components/proofs/BarrelSearchProof';
import { CrdtSyncProof } from '@/components/proofs/CrdtSyncProof';
import { EdgeInferenceProof } from '@/components/proofs/EdgeInferenceProof';
import { HammingEccProof } from '@/components/proofs/HammingEccProof';
import { categoryLabels, projects } from '@/data/projects';
import {
  getProjectDetailJsonLd,
  serializeJsonLd,
  SITE_URL,
} from '@/data/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'System Not Found' };
  const track = categoryLabels[project.category];
  return {
    title: `${project.title} - ${track}`,
    description: `${project.intent} ${project.purpose}`,
    keywords: [
      project.title,
      track,
      ...project.tech,
      'Furqan Ahmad Basra',
      'Furqan Basra',
      'AI Developer',
      'Systems Software Engineer',
    ],
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Furqan Ahmad Basra`,
      description: `${project.intent} ${project.purpose}`,
      url: `${SITE_URL}/work/${project.slug}`,
      type: 'article',
      images: project.visual ? [
        {
          url: project.visual,
          width: 960,
          height: 600,
          alt: `${project.title} architecture specification by Furqan Ahmad Basra`,
        },
      ] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Furqan Ahmad Basra`,
      description: project.intent,
      images: project.visual ? [project.visual] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, 3);
  const projectJsonLd = getProjectDetailJsonLd(project);

  return (
    <div className="canvas-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }}
      />
      <SiteNav />

      <main>
        {/* =================================================================
            RFC CASE STUDY HEADER
            ================================================================= */}
        <section className="hero-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="space-y-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors duration-150"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>Back to Work</span>
                </Link>
                <div className="font-mono-tech text-xs text-[var(--ink-muted)] space-y-1 pt-2">
                  <div>Year: {project.year}</div>
                  <div>Context: {project.chapter}</div>
                  <div>
                    Archive: {String(index + 1).padStart(2, '0')} / {projects.length}
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-5">
              <span className="rail-label block text-[var(--accent)]">
                {categoryLabels[project.category]}
              </span>
              <h1 className="heading-hero max-w-3xl m-0">{project.title}</h1>
              <p className="prose-lead text-[var(--ink-primary)] m-0">
                {project.intent}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tech.map((t) => (
                  <span key={t} className="tech-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {project.architecture.length === 0 ? (
          <section className="section-block rule-bottom">
            <div className="frame editorial-grid">
              <p className="rail-label m-0">Final-year project</p>
              <div className="space-y-3">
                <h2 className="heading-chapter m-0">Research goal</h2>
                <p className="prose-body m-0">{project.purpose}</p>
              </div>
            </div>
          </section>
        ) : (
          <section className="section-block rule-bottom">
            <div className="frame editorial-grid">
              <aside className="editorial-rail">
                <nav
                  aria-label="Case study sections"
                  className="editorial-rail-sticky space-y-2 font-mono-tech text-xs text-[var(--ink-muted)]"
                >
                  <div className="text-[var(--ink-primary)] font-medium pb-1">
                    Specification
                  </div>
                  <a href="#overview" className="block hover:text-[var(--ink-primary)]">
                    Overview &amp; Objective
                  </a>
                  <a href="#proof" className="block hover:text-[var(--ink-primary)]">
                    {project.proofKind ? 'Interactive Proof' : 'System Topology'}
                  </a>
                  <a href="#decisions" className="block hover:text-[var(--ink-primary)]">
                    Key Decisions
                  </a>
                  <a href="#pipeline" className="block hover:text-[var(--ink-primary)]">
                    Execution Pipeline
                  </a>
                </nav>
              </aside>

              <div className="space-y-14">
                {/* Overview & Engineering Objective */}
                <div id="overview" className="space-y-6 scroll-mt-24">
                  <div className="space-y-3">
                    <h2 className="heading-chapter m-0">Problem &amp; architectural overview</h2>
                    <p className="prose-body m-0">{project.summary}</p>
                  </div>

                  <div className="surface-subtle p-5 space-y-1.5">
                    <div className="font-mono-tech text-[11px] text-[var(--accent)]">
                      PROJECT GOAL
                    </div>
                    <p className="text-sm sm:text-[15px] text-[var(--ink-primary)] leading-relaxed m-0">
                      {project.purpose}
                    </p>
                  </div>
                </div>

                {/* Live Executable Proof OR Native System Topology Blueprint */}
                <div id="proof" className="space-y-4 scroll-mt-24">
                  <div className="space-y-1">
                    <h2 className="heading-chapter m-0">
                      {project.proofKind
                        ? 'Interactive algorithm workbench'
                        : 'System execution topology'}
                    </h2>
                    <p className="prose-body text-sm m-0">
                      {project.proofKind
                        ? 'Try a simplified example in the browser. The demo illustrates one mechanism from the project.'
                        : 'End-to-end dataflow across ingestion, processing, and output boundaries.'}
                    </p>
                  </div>

                  {project.proofKind === 'compiler' ? (
                    <CompilerPassProof />
                  ) : project.proofKind === 'barrel-search' ? (
                    <BarrelSearchProof />
                  ) : project.proofKind === 'crdt' ? (
                    <CrdtSyncProof />
                  ) : project.proofKind === 'edge-rag' ? (
                    <EdgeInferenceProof />
                  ) : project.proofKind === 'hamming-ecc' ? (
                    <HammingEccProof />
                  ) : (
                    <ProjectVisual project={project} size="detail" />
                  )}
                </div>

                {/* Key Engineering Decisions */}
                <div id="decisions" className="space-y-5 scroll-mt-24">
                  <h2 className="heading-chapter m-0">Key engineering decisions</h2>
                  <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {project.decisions.map((decision, i) => (
                      <div key={i} className="py-4 flex items-start gap-4">
                        <span className="font-mono-tech text-xs text-[var(--accent)] pt-0.5 shrink-0">
                          Decision {i + 1}
                        </span>
                        <p className="prose-body text-sm m-0 text-[var(--ink-primary)]">
                          {decision}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Pipeline */}
                <div id="pipeline" className="space-y-5 scroll-mt-24">
                  <h2 className="heading-chapter m-0">Pipeline stages &amp; primitives</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {project.architecture.map((stage, i) => (
                      <div
                        key={stage}
                        className="surface-panel p-4 flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
                          <span>Stage {String(i + 1).padStart(2, '0')}</span>
                          <span>{project.tech[i % project.tech.length]}</span>
                        </div>
                        <div className="text-sm font-medium text-[var(--ink-primary)]">
                          {stage}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Systems in Domain */}
                {related.length > 0 && (
                  <div className="space-y-4 pt-6 rule-top">
                    <h2 className="heading-title m-0">
                      Related work in {categoryLabels[project.category]}
                    </h2>
                    <div className="focus-ledger divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                      {related.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/work/${rel.slug}`}
                          className="focus-row flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 px-2"
                        >
                          <span className="text-sm font-medium text-[var(--ink-primary)]">
                            {rel.title}
                          </span>
                          <span className="text-xs text-[var(--ink-muted)] sm:text-right">
                            {rel.intent}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================
            SEQUENTIAL PREVIOUS / NEXT CASE STUDY NAV
            ================================================================= */}
        <section className="py-10 bg-[var(--bg-subtle)]">
          <div className="frame grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/work/${prev.slug}`}
              className="surface-panel p-5 flex flex-col gap-1.5 hover:border-[var(--border-strong)] transition-colors duration-150"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Previous System</span>
              </span>
              <span className="text-base font-medium text-[var(--ink-primary)]">
                {prev.title}
              </span>
              <span className="text-xs text-[var(--ink-secondary)] truncate">
                {prev.intent}
              </span>
            </Link>

            <Link
              href={`/work/${next.slug}`}
              className="surface-panel p-5 flex flex-col gap-1.5 sm:items-end sm:text-right hover:border-[var(--border-strong)] transition-colors duration-150"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                <span>Next System</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-base font-medium text-[var(--ink-primary)]">
                {next.title}
              </span>
              <span className="text-xs text-[var(--ink-secondary)] truncate max-w-full">
                {next.intent}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
