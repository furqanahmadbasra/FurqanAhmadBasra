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
          01. COMPACT ARCHIVE HEADER
          ===================================================================== */}
      <section className="pt-32 pb-12 sm:pt-38 sm:pb-16">
        <div className="frame flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <MiniIsoCube />
              <span className="micro-accent">Systems Catalogue · 23 Builds</span>
            </div>
            <h1 className="display-giant text-[clamp(2.15rem,4.3vw,3.9rem)] m-0">
              Architectural intent across{' '}
              <span className="text-[#EF5514]">every build</span>.
            </h1>
            <p className="text-base text-[#A1AABD] max-w-[58ch] m-0">
              Organized chronologically from active edge-quantization research and multi-agent platforms back to foundational C and relational systems.
            </p>
          </div>
          <Link href="/work" className="btn-cobalt self-start lg:self-end shrink-0">
            Filter by Domain <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* =====================================================================
          02. COMPACT FLAGSHIP INSPECTOR
          ===================================================================== */}
      <section className="pb-16 sm:pb-22">
        <div className="frame">
          <div className="panel-cobalt rounded-3xl p-6 sm:p-8">
            <div
              className="flex flex-wrap gap-2 pb-6 mb-7 border-b border-white/12"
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

            <Link
              href={`/work/${active.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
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
                <h2 className="display-lg text-2xl sm:text-4xl m-0 group-hover:text-[#EF5514] transition-colors">
                  {active.title}
                </h2>
                <p className="text-base font-medium text-white/95 leading-snug m-0">
                  {active.intent}
                </p>
                <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                  {active.summary}
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#EF5514] pt-1">
                  Open System Specification <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. COMPLETE CHAPTER ARCHIVE (UNIFORM COMPACT 2-COL CARDS)
          ===================================================================== */}
      <section className="py-12 sm:py-18">
        <div className="frame space-y-16">
          {grouped.map((group) => (
            <div
              key={group.chapter}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 rule-top items-start"
            >
              <div className="lg:col-span-3 lg:sticky lg:top-24">
                <span className="micro-accent block mb-1.5">Timeline</span>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white m-0">
                  {group.chapter}
                </h2>
                <span className="font-mono text-xs text-[#697388] mt-1 block">
                  {group.items.length} {group.items.length === 1 ? 'system' : 'systems'}
                </span>
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {group.items.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group panel-obsidian rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-[#EF5514]/50 transition-colors"
                  >
                    <div className="space-y-3.5">
                      <ProjectVisual
                        src={project.visual}
                        alt={`${project.title} technical viewport`}
                        size="compact"
                      />
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="micro-index block mb-1">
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

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white/[0.04] font-mono text-[10px] text-[#A1AABD]"
                        >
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
