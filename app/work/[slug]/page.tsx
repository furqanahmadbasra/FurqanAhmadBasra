import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { categoryLabels, projects } from '@/data/projects';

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
  return {
    title: project.title,
    description: project.intent,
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
    .slice(0, 2);

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. BALANCED 6/6 HERO SPLIT (COMPACT, NEVER OVERSIZED)
          ===================================================================== */}
      <section className="pt-32 pb-16 sm:pt-38 sm:pb-22">
        <div className="frame space-y-8">
          <div className="flex items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1AABD] hover:text-white transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" /> Archive
            </Link>
            <span className="text-white/20 font-mono text-xs">/</span>
            <Link
              href="/work"
              className="font-mono text-xs uppercase tracking-wider text-[#A1AABD] hover:text-[#EF5514] transition-colors"
            >
              {categoryLabels[project.category]}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="micro-accent block">
                {project.chapter} · {categoryLabels[project.category]}
              </span>
              <h1 className="display-giant text-[clamp(2.2rem,4.8vw,3.9rem)] m-0">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg font-medium text-white/95 leading-snug m-0">
                {project.intent}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-lg border border-white/12 bg-white/[0.04] font-mono text-xs text-white/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectVisual
                src={project.visual}
                alt={`${project.title} technical system viewport`}
                size="detail"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. ARCHITECTURAL INTENT & PURPOSE
          ===================================================================== */}
      <section className="band-sec py-18 sm:py-22">
        <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2">
            <span className="micro-accent block">Engineering Objective</span>
            <p className="font-display font-semibold text-xl sm:text-2xl text-white leading-snug m-0">
              {project.purpose}
            </p>
          </div>
          <div className="lg:col-span-7">
            <span className="micro-index text-white/60 block mb-2">System Rationale</span>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed m-0">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. EXECUTION PIPELINE STAGES
          ===================================================================== */}
      <section className="band-dom py-18 sm:py-24">
        <div className="frame">
          <div className="mb-10">
            <span className="micro-accent block mb-2">Execution Pipeline</span>
            <h2 className="display-lg text-2xl sm:text-3xl m-0">
              Architectural data &amp; control flow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {project.architecture.map((stage, i) => {
              const isLast = i === project.architecture.length - 1;
              return (
                <div
                  key={stage}
                  className={`rounded-2xl p-5 flex flex-col justify-between min-h-[132px] ${
                    isLast
                      ? 'bg-[#120094] border border-[#4D3BFF]/60 text-white'
                      : 'panel-obsidian text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#EF5514]">0{i + 1}</span>
                    {isLast && <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />}
                  </div>
                  <span className="font-display font-semibold text-sm sm:text-base leading-snug">
                    {stage}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. RELATED SYSTEMS & PREV/NEXT NAVIGATION
          ===================================================================== */}
      <section className="band-dom-lift py-18 sm:py-24 rule-top">
        <div className="frame space-y-14">
          {related.length > 0 && (
            <div>
              <span className="micro-accent block mb-5">Related Systems in Track</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    className="group panel-obsidian rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 hover:border-[#EF5514]/50 transition-colors"
                  >
                    <ProjectVisual
                      src={item.visual}
                      alt={`${item.title} preview`}
                      size="compact"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display font-bold text-lg text-white group-hover:text-[#EF5514] transition-colors">
                        {item.title}
                      </span>
                      <ArrowUpRight size={18} className="text-[#EF5514]" aria-hidden="true" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1AABD] m-0">{item.intent}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-10 rule-top">
            <Link
              href={`/work/${prev.slug}`}
              className="group panel-obsidian rounded-2xl p-6 flex flex-col justify-between min-h-[124px] hover:border-white/30 transition-colors"
            >
              <span className="micro-index inline-flex items-center gap-2">
                <ArrowLeft size={13} aria-hidden="true" /> Previous System
              </span>
              <span className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#EF5514] transition-colors">
                {prev.title}
              </span>
            </Link>

            <Link
              href={`/work/${next.slug}`}
              className="group panel-cobalt rounded-2xl p-6 flex flex-col justify-between min-h-[124px] hover:border-[#EF5514]/60 transition-colors text-right items-end"
            >
              <span className="micro-accent inline-flex items-center gap-2">
                Next System <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xl sm:text-2xl text-white">
                {next.title}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
