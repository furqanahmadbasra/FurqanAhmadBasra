import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { LanyardCardClient } from '@/components/visuals/LanyardCardClient';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { FlagshipWorkbench } from '@/components/proofs/FlagshipWorkbench';
import { categoryLabels, featuredProjects, projects } from '@/data/projects';
import {
  capabilityConstellations,
  craftSignals,
  engineeringPrinciples,
  identityDisciplines,
} from '@/data/story';
import {
  AEO_FAQS,
  getFaqJsonLd,
  getHomePageJsonLd,
  serializeJsonLd,
} from '@/data/seo';

export default function HomePage() {
  const homeJsonLd = getHomePageJsonLd(featuredProjects);
  const faqJsonLd = getFaqJsonLd();
  const archivePreview = projects.filter((p) => !p.featured).slice(0, 8);

  return (
    <div className="canvas-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <SiteNav />

      <main>
        {/* =================================================================
            HERO - ASYMMETRIC EDITORIAL SPLIT (7fr / 5fr)
            ================================================================= */}
        <section className="hero-block rule-bottom">
          <div className="frame">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="rail-label m-0">
                  Furqan Ahmad Basra · Systems &amp; Applied AI Engineer
                </p>

                <h1 className="heading-hero max-w-3xl m-0">
                  Building from compilers and zero-STL C++ engines up to offline Edge AI.
                </h1>

                <p className="prose-lead m-0">
                  Final-year Computer Science undergraduate at NUST Islamabad. I care equally about what happens inside memory barrels, IR optimization passes, and Lamport CRDTs as how compact Small Language Models and RAG pipelines behave in production.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href="/work" className="btn-primary">
                    <span>Explore selected systems</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link href="/lab" className="btn-secondary">
                    <span>Open interactive lab</span>
                  </Link>
                </div>

                <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[var(--border-hairline)]">
                  <div>
                    <div className="font-mono-tech text-sm font-medium text-[var(--ink-primary)]">
                      &lt; 50 ms
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      Zero-STL search over 50k+ docs
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-sm font-medium text-[var(--ink-primary)]">
                      1.62x IR Speedup
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      5-pass C-to-LLVM compiler
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="font-mono-tech text-sm font-medium text-[var(--ink-primary)]">
                      Offline Edge SLMs
                    </div>
                    <div className="text-xs text-[var(--ink-muted)]">
                      Distilled models for local hardware
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <LanyardCardClient />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            CHAPTER 1 - THE STORY & FOUR ENGINEERING PILLARS (STICKY RAIL)
            ================================================================= */}
        <section className="section-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Engineering Thesis</span>
                <p className="text-xs text-[var(--ink-muted)] m-0 max-w-[22ch]">
                  Why low-level systems discipline makes applied AI reliable.
                </p>
              </div>
            </aside>

            <div className="space-y-10">
              <div className="space-y-4 max-w-3xl">
                <h2 className="heading-chapter m-0">
                  Most AI prototypes fail at the systems boundary: slow retrieval, noisy corpora, or cloud-only latency.
                </h2>
                <p className="prose-body m-0">
                  At NUST, I started by writing stack-only procedural C, open-addressed hash tables without the C++ Standard Template Library, Hamming parity memory scrubbers, and Flex/Bison-to-LLVM IR compilers. That foundation changed how I build modern AI and web products: measure memory, gate noisy inputs early, and make distributed state converge deterministically.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-hairline)]">
                {identityDisciplines.map((item) => (
                  <div
                    key={item.title}
                    className="border-r border-b border-[var(--border-hairline)] p-5 sm:p-6 flex flex-col justify-between gap-4 bg-[var(--bg-canvas)]"
                  >
                    <div className="space-y-2">
                      <h3 className="heading-title m-0">{item.title}</h3>
                      <p className="prose-body text-sm m-0">{item.line}</p>
                    </div>
                    <Link
                      href={`/work/${item.anchorSlug}`}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-150 w-fit"
                    >
                      <span>Proof: {item.anchorProject}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            CHAPTER 2 - EXECUTABLE PROOFS WORKBENCH (INTERACTIVE CODE)
            ================================================================= */}
        <section className="section-block rule-bottom bg-[var(--bg-subtle)]">
          <div className="frame space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="rail-label block">Executable Proofs</span>
              <h2 className="heading-chapter m-0">
                Inspect the algorithms directly instead of trusting static screenshots.
              </h2>
              <p className="prose-body m-0">
                Toggle compiler optimization passes, route terms across 64 FNV-1a hash barrels, simulate a WebSocket partition between two Lamport CRDT peers, or test a 6ms speech intent gate right here in the browser.
              </p>
            </div>

            <FlagshipWorkbench />
          </div>
        </section>

        {/* =================================================================
            CHAPTER 3 - SELECTED SYSTEMS DEEP-DIVE (ASYMMETRIC DOSSIERS)
            ================================================================= */}
        <section className="section-block rule-bottom">
          <div className="frame space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <h2 className="heading-chapter m-0">Selected engineering case studies</h2>
                <p className="prose-body m-0">
                  Six flagship builds spanning offline Edge AI, intent-gated speech retrieval, zero-STL C++ indexing, LLVM compilers, and lock-free collaborative state.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] hover:underline shrink-0"
              >
                <span>Filter all 23 systems</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-12">
              {featuredProjects.map((project, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <article
                    key={project.slug}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-10 first:pt-0 first:border-t-0 border-t border-[var(--border-hairline)]"
                  >
                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        reverse ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
                        <span>{project.year}</span>
                        <span>/</span>
                        <span>{categoryLabels[project.category]}</span>
                        <span>/</span>
                        <span>{project.chapter}</span>
                      </div>

                      <h3 className="heading-chapter text-[clamp(1.35rem,2vw,1.8rem)] m-0">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-[var(--accent)] transition-colors duration-150"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="text-sm sm:text-[15.5px] font-medium text-[var(--ink-primary)] leading-relaxed m-0">
                        {project.intent}
                      </p>

                      <p className="prose-body text-sm m-0">{project.summary}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((t) => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors duration-150"
                        >
                          <span>Read technical architecture</span>
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        reverse ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <Link href={`/work/${project.slug}`} className="block group">
                        <ProjectVisual
                          project={project}
                          size="featured"
                          className="transition-colors duration-150 group-hover:border-[var(--border-strong)]"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            CHAPTER 4 - EXPERIENCE & PRINCIPLES (EDITORIAL RAIL LEDGER)
            ================================================================= */}
        <section className="section-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Practice &amp; Trajectory</span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
                >
                  <span>Full biography</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <div className="space-y-12">
              <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {craftSignals.map((entry) => (
                  <div
                    key={entry.role}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                  >
                    <div className="sm:col-span-4 space-y-0.5">
                      <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                        {entry.time}
                      </div>
                      <div className="text-xs text-[var(--ink-secondary)]">
                        {entry.place}
                      </div>
                    </div>
                    <div className="sm:col-span-8 space-y-1.5">
                      <h3 className="heading-title text-base m-0">{entry.role}</h3>
                      <p className="prose-body text-sm m-0">{entry.line}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {engineeringPrinciples.map((p) => (
                  <div key={p.title} className="space-y-2">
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
          </div>
        </section>

        {/* =================================================================
            CHAPTER 5 - TECHNICAL CAPABILITY MATRIX (4-COLUMN SPEC SHEET)
            ================================================================= */}
        <section className="section-block rule-bottom bg-[var(--bg-subtle)]">
          <div className="frame space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2 className="heading-chapter m-0">Technical stack mapped to shipped work</h2>
              <p className="prose-body m-0">
                No arbitrary skill percentages: every tool below powers one or more documented systems in the archive.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {capabilityConstellations.map((group) => (
                <div
                  key={group.name}
                  className="border-r border-b border-[var(--border-hairline)] p-5 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium text-[var(--ink-primary)] m-0">
                      {group.name}
                    </h3>
                    <ul className="list-none p-0 m-0 space-y-1.5 font-mono-tech text-xs text-[var(--ink-secondary)]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    Used in: {group.proof}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            CHAPTER 6 - PACO-STYLE FOCUS-DIMMING ARCHIVE PREVIEW & FAQ
            ================================================================= */}
        <section className="section-block">
          <div className="frame space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <h2 className="heading-chapter m-0">More from the 23-system archive</h2>
                  <p className="prose-body text-sm m-0">
                    Additional builds across MapReduce retrieval, OS fault tolerance, NSTP firewall ML, and data engineering.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] hover:underline shrink-0"
                >
                  <span>Open complete 23-row ledger</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="focus-ledger divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {archivePreview.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    className="focus-row grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-3.5 px-2 items-baseline"
                  >
                    <span className="md:col-span-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.year}
                    </span>
                    <span className="md:col-span-3 text-sm font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </span>
                    <span className="md:col-span-6 text-xs sm:text-[13.5px] text-[var(--ink-secondary)] truncate">
                      {item.intent}
                    </span>
                    <span className="md:col-span-2 font-mono-tech text-[11px] text-[var(--ink-muted)] md:text-right">
                      {item.tech[0]} · {item.tech[1]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Clean AEO / Engineering FAQ Accordion-Free Ledger */}
            <div className="editorial-grid pt-6 rule-top">
              <aside className="editorial-rail">
                <span className="rail-label block">Quick Answers</span>
              </aside>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AEO_FAQS.map((faq) => (
                  <div key={faq.question} className="space-y-1.5">
                    <h3 className="text-sm font-medium text-[var(--ink-primary)] m-0">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] leading-relaxed text-[var(--ink-secondary)] m-0">
                      {faq.answer}
                    </p>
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
