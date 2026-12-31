'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import {
  categoryLabels,
  projects,
  type ProjectCategory,
} from '@/data/projects';

const TRACKS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai-ml', label: 'Edge AI, SLMs & RAG' },
  { id: 'systems', label: 'Compilers & Low-Level' },
  { id: 'full-stack', label: 'Distributed & Web' },
  { id: 'security', label: 'Cybersecurity' },
  { id: 'mobile', label: 'Mobile' },
];

export default function WorkPage() {
  const [activeTrack, setActiveTrack] = useState<'all' | ProjectCategory>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const trackOk = activeTrack === 'all' || p.category === activeTrack;
      if (!trackOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.intent.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeTrack, search]);

  const leadProject = filtered[0];
  const restProjects = filtered.slice(1);

  return (
    <div className="canvas-shell">
      <SiteNav />

      <main>
        <section className="hero-block rule-bottom">
          <div className="frame space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="rail-label m-0">Selected Work &amp; Domain Explorer</p>
              <h1 className="heading-hero m-0">
                Systems organized by the engineering problem they solve.
              </h1>
              <p className="prose-lead m-0">
                Filter across offline Edge AI and RAG retrieval, C/C++ compilers and memory systems, lock-free CRDT web platforms, and network defense pipelines.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
              <div
                role="tablist"
                aria-label="Filter projects by engineering domain"
                className="flex flex-wrap items-center gap-1.5"
              >
                {TRACKS.map((track) => {
                  const active = activeTrack === track.id;
                  const count =
                    track.id === 'all'
                      ? projects.length
                      : projects.filter((p) => p.category === track.id).length;

                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTrack(track.id)}
                      className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-medium transition-colors duration-150 ${
                        active
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="work-filter-pill"
                          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                          className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]"
                        />
                      )}
                      <span>{track.label}</span>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 w-full lg:w-72">
                <Search className="size-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search systems by keyword or technology"
                  placeholder="Filter by stack (e.g. LLVM, CRDT, RAG)..."
                  className="w-full bg-transparent text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="frame space-y-12">
            {!leadProject ? (
              <div className="surface-panel p-10 text-center space-y-3">
                <p className="text-sm text-[var(--ink-secondary)] m-0">
                  No systems matched &ldquo;{search}&rdquo; in this track.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTrack('all');
                    setSearch('');
                  }}
                  className="btn-secondary text-xs"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <>
                {/* Lead Asymmetric Feature */}
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-12 rule-bottom">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="font-mono-tech text-xs text-[var(--accent)]">
                      Lead Case Study · {categoryLabels[leadProject.category]} · {leadProject.year}
                    </div>
                    <h2 className="heading-chapter m-0">
                      <Link
                        href={`/work/${leadProject.slug}`}
                        className="hover:text-[var(--accent)] transition-colors duration-150"
                      >
                        {leadProject.title}
                      </Link>
                    </h2>
                    <p className="text-[15.5px] font-medium text-[var(--ink-primary)] m-0">
                      {leadProject.intent}
                    </p>
                    <p className="prose-body text-sm m-0">{leadProject.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {leadProject.tech.map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <Link href={`/work/${leadProject.slug}`} className="btn-primary">
                        <span>Open technical specification</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <Link href={`/work/${leadProject.slug}`} className="block group">
                      <ProjectVisual
                        project={leadProject}
                        size="featured"
                        className="transition-colors duration-150 group-hover:border-[var(--border-strong)]"
                      />
                    </Link>
                  </div>
                </article>

                {/* 2-Column Architectural Dossier Grid (never 3 equal SaaS cards) */}
                {restProjects.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {restProjects.map((project) => (
                      <article
                        key={project.slug}
                        className="surface-panel p-6 flex flex-col justify-between gap-6 hover:border-[var(--border-strong)] transition-colors duration-150"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                            <span>{categoryLabels[project.category]}</span>
                            <span>{project.year}</span>
                          </div>

                          <div className="space-y-2">
                            <h3 className="heading-title m-0">
                              <Link
                                href={`/work/${project.slug}`}
                                className="hover:text-[var(--accent)] transition-colors duration-150"
                              >
                                {project.title}
                              </Link>
                            </h3>
                            <p className="text-sm font-medium text-[var(--ink-primary)] m-0">
                              {project.intent}
                            </p>
                            <p className="text-xs sm:text-[13.5px] leading-relaxed text-[var(--ink-secondary)] m-0">
                              {project.summary}
                            </p>
                          </div>

                          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 space-y-1.5">
                            <div className="font-mono-tech text-[10.5px] text-[var(--ink-muted)]">
                              PIPELINE STAGES
                            </div>
                            <div className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                              {project.architecture.slice(0, 3).join(' -> ')}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.slice(0, 5).map((t) => (
                              <span key={t} className="tech-chip">
                                {t}
                              </span>
                            ))}
                          </div>

                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[var(--accent)] hover:underline w-fit"
                          >
                            <span>Inspect full architecture</span>
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
