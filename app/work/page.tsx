'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { MiniIsoCube } from '@/components/visuals/KineticBoxes';
import { categoryLabels, projects, type ProjectCategory } from '@/data/projects';

const filters: (ProjectCategory | 'all')[] = [
  'all',
  'ai-ml',
  'full-stack',
  'systems',
  'security',
  'mobile',
];

export default function WorkPage() {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

  const visible = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. FILTER CONSOLE HEADER
          ===================================================================== */}
      <section className="band-sec pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="frame space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <div className="eyebrow-pill">
                <MiniIsoCube />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                  Domain Filter · {visible.length} of {projects.length} Systems
                </span>
              </div>
              <h1 className="display-giant text-[clamp(2.05rem,3.7vw,3.5rem)] m-0">
                Inspect systems by{' '}
                <span className="text-[#EF5514]">technical track</span>.
              </h1>
            </div>

            <div className="inline-flex rounded-full border border-white/15 p-1 self-start lg:self-end bg-[#07080B]/75">
              {(['grid', 'index'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-colors ${
                    viewMode === mode
                      ? 'bg-[#EF5514] text-white font-semibold'
                      : 'text-[#A1AABD] hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-wrap gap-2.5 pt-6 border-t border-white/10"
            role="group"
            aria-label="Filter systems by engineering track"
          >
            {filters.map((cat) => {
              const selected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full font-display text-xs sm:text-sm font-semibold transition-colors ${
                    selected
                      ? 'bg-white text-[#07080B]'
                      : 'border border-white/15 bg-black/30 text-[#CBD5E1] hover:border-[#EF5514] hover:text-white'
                  }`}
                >
                  {cat === 'all' ? `All Systems (${projects.length})` : categoryLabels[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. BALANCED 3-COLUMN GRID OR STRUCTURED TECHNICAL INDEX
          ===================================================================== */}
      <section className="band-dom section-pad min-h-[55vh]">
        <div className="frame">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visible.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group panel-obsidian rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#EF5514]/50 transition-colors"
                >
                  <div className="space-y-4">
                    <ProjectVisual
                      src={project.visual}
                      alt={`${project.title} system preview`}
                      size="compact"
                    />
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="micro-index block">
                          {categoryLabels[project.category]}
                        </span>
                        <h2 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                          {project.title}
                        </h2>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#EF5514] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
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
          ) : (
            <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0A0C12]">
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 border-b border-white/10 bg-white/[0.02] micro-index">
                <span className="md:col-span-3">System</span>
                <span className="md:col-span-6">Engineering Intent</span>
                <span className="md:col-span-3 text-right">Domain Track</span>
              </div>
              <div className="divide-y divide-white/10">
                {visible.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#120094]/20 transition-colors"
                  >
                    <div className="md:col-span-3">
                      <h2 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#EF5514] transition-colors m-0">
                        {project.title}
                      </h2>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-sm text-[#A1AABD] leading-relaxed m-0">{project.intent}</p>
                    </div>
                    <div className="md:col-span-3 flex items-center md:justify-end gap-3">
                      <span className="micro-index">{categoryLabels[project.category]}</span>
                      <ArrowUpRight size={17} className="text-[#EF5514] shrink-0" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="band-dom-lift py-16 rule-top">
        <div className="frame flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-base text-[#CBD5E1] m-0">
            View systems grouped chronologically by academic and research timeline.
          </p>
          <Link href="/projects" className="btn-outline shrink-0">
            Timeline Archive <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
