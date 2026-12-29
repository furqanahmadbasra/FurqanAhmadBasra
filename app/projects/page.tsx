'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { MiniIsoCube } from '@/components/visuals/KineticBoxes';
import { categoryLabels, featuredProjects, projects } from '@/data/projects';

const chapterSequence = [
  'Final Year Research',
  'Semester 6',
  'NSTP Internship',
  'Client Delivery',
  'Semester 5',
  'Semester 4',
  'Semester 3',
  'Semester 2',
  'Semester 1',
  'Independent Build',
];

const grouped = chapterSequence
  .map((chapter) => ({
    chapter,
    items: projects.filter((p) => p.chapter === chapter),
  }))
  .filter((g) => g.items.length > 0);

export default function ProjectsPage() {
  const [spotlightSlug, setSpotlightSlug] = useState(featuredProjects[0].slug);
  const active = featuredProjects.find((p) => p.slug === spotlightSlug) ?? featuredProjects[0];

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. ARCHIVE HEADER
          ===================================================================== */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-14">
        <div className="frame flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5">
            <div className="eyebrow-pill">
              <MiniIsoCube />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                Systems Catalogue · 23 Documented Builds
              </span>
            </div>
            <h1 className="display-giant text-[clamp(2.1rem,3.8vw,3.55rem)] m-0">
              Architectural intent across{' '}
              <span className="text-[#EF5514]">every build</span>.
            </h1>
            <p className="text-base text-[#A1AABD] max-w-[58ch] leading-relaxed m-0">
              Organized chronologically from active edge-quantization research and multi-agent platforms back to foundational C and relational systems.
            </p>
          </div>
          <Link href="/work" className="btn-cobalt self-start lg:self-end shrink-0">
            Filter by Domain <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* =====================================================================
          02. FLAGSHIP INSPECTOR
          ===================================================================== */}
      <section className="pb-20 sm:pb-24">
        <div className="frame">
          <div className="panel-cobalt rounded-3xl p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/12">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Flagship systems"
              >
                {featuredProjects.map((fp) => (
                  <button
                    key={fp.slug}
                    type="button"
                    role="tab"
                    aria-selected={fp.slug === active.slug}
                    onClick={() => setSpotlightSlug(fp.slug)}
                    className={`px-3.5 py-1.5 rounded-full font-display text-xs font-semibold transition-colors ${
                      fp.slug === active.slug
                        ? 'bg-[#EF5514] text-white'
                        : 'border border-white/15 bg-black/25 text-[#CBD5E1] hover:text-white hover:border-white/35'
                    }`}
                  >
                    {fp.title}
                  </button>
                ))}
              </div>
              <span className="micro-index text-white/60 hidden xl:block">
                01 // Featured Inspector
              </span>
            </div>

            <Link
              href={`/work/${active.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-6">
                <ProjectVisual
                  src={active.visual}
                  alt={`${active.title} technical viewport`}
                  size="featured"
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className="micro-index text-white/70 block">
                  {categoryLabels[active.category]} · {active.chapter}
                </span>
                <h2 className="display-lg text-[clamp(1.75rem,3vw,2.45rem)] m-0 group-hover:text-[#EF5514] transition-colors">
                  {active.title}
                </h2>
                <p className="text-base font-medium text-white/95 leading-snug m-0">
                  {active.intent}
                </p>
                <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed m-0">
                  {active.summary}
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#EF5514] pt-2">
                  Open System Specification <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. COMPLETE CHAPTER ARCHIVE
          ===================================================================== */}
      <section className="section-pad rule-top">
        <div className="frame space-y-20">
          {grouped.map((group, gIdx) => (
            <div
              key={group.chapter}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start ${
                gIdx > 0 ? 'pt-14 rule-top' : ''
              }`}
            >
              <div className="lg:col-span-3 lg:sticky lg:top-28 space-y-1.5">
                <span className="micro-accent block">
                  Chapter {String(gIdx + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white m-0">
                  {group.chapter}
                </h2>
                <span className="font-mono text-xs text-[#697388] block">
                  {group.items.length} {group.items.length === 1 ? 'documented system' : 'documented systems'}
                </span>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-7">
                {group.items.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group panel-obsidian rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#EF5514]/50 transition-colors"
                  >
                    <div className="space-y-4">
                      <ProjectVisual
                        src={project.visual}
                        alt={`${project.title} technical viewport`}
                        size="compact"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="micro-index block">
                            {categoryLabels[project.category]}
                          </span>
                          <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                            {project.title}
                          </h3>
                        </div>
                        <ArrowUpRight
                          size={18}
                          className="text-[#EF5514] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed m-0">
                        {project.intent}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-white/[0.08]">
                      {project.tech.slice(0, 4).map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
