import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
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
    title: `${project.title} — ${track}`,
    description: `${project.intent} ${project.purpose} Engineered by Furqan Ahmad Basra.`,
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
      title: `${project.title} · Furqan Ahmad Basra`,
      description: `${project.intent} ${project.purpose}`,
      url: `${SITE_URL}/work/${project.slug}`,
      type: 'article',
      images: [
        {
          url: project.visual,
          width: 960,
          height: 600,
          alt: `${project.title} architecture diagram by Furqan Ahmad Basra`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} · Furqan Ahmad Basra`,
      description: project.intent,
      images: [project.visual],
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
    .slice(0, 2);
  const projectJsonLd = getProjectDetailJsonLd(project);

  return (
    <div className="canvas-shell band-dom">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }}
      />
      <SiteNav />

      {/* =====================================================================
          01. BALANCED 6/6 SPECIFICATION HERO
          ===================================================================== */}
      <section className="section-hero">
        <div className="frame space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 rule-bottom">
            <div className="flex items-center gap-3.5">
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
            <span className="micro-index">
              System {String(index + 1).padStart(2, '0')} of {projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="micro-accent block">
                {project.chapter} · {categoryLabels[project.category]}
              </span>
              <h1 className="display-giant text-[clamp(1.95rem,3.5vw,3.25rem)] m-0">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg font-medium text-white/95 leading-relaxed m-0">
                {project.intent}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-chip !text-white/90">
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
      <section className="band-sec py-16 sm:py-20">
        <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl border border-white/12 bg-[#07080B]/75 p-7 space-y-3">
            <span className="micro-accent block">01 // Engineering Objective</span>
            <p className="font-display font-semibold text-lg sm:text-xl text-white leading-snug m-0">
              {project.purpose}
            </p>
          </div>
          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#07080B]/75 p-7 space-y-3">
            <span className="micro-index text-white/70 block">02 // System Rationale</span>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed m-0">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. EXECUTION PIPELINE STAGES
          ===================================================================== */}
      <section className="band-dom section-pad">
        <div className="frame">
          <div className="mb-12 space-y-2.5">
            <span className="micro-accent block">03 // Execution Pipeline</span>
            <h2 className="display-lg text-[clamp(1.75rem,3vw,2.4rem)] m-0">
              Architectural data &amp; control flow
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {project.architecture.map((stage, i) => {
              const isLast = i === project.architecture.length - 1;
              return (
                <div
                  key={stage}
                  className={`rounded-2xl p-6 flex flex-col justify-between min-h-[148px] ${
                    isLast
                      ? 'bg-[#120094] border border-[#4D3BFF]/60 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]'
                      : 'panel-obsidian text-white'
                  }`}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-mono text-xs font-semibold text-[#EF5514]">
                      STAGE 0{i + 1}
                    </span>
                    {isLast && <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />}
                  </div>
                  <span className="font-display font-semibold text-sm sm:text-[0.95rem] leading-snug pt-3">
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
      <section className="band-dom-lift section-pad rule-top">
        <div className="frame space-y-16">
          {related.length > 0 && (
            <div className="space-y-6">
              <span className="micro-accent block">04 // Related Systems in Track</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    className="group panel-obsidian rounded-2xl p-6 flex flex-col gap-4 hover:border-[#EF5514]/50 transition-colors"
                  >
                    <ProjectVisual
                      src={item.visual}
                      alt={`${item.title} preview`}
                      size="compact"
                    />
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="font-display font-bold text-lg text-white group-hover:text-[#EF5514] transition-colors">
                        {item.title}
                      </span>
                      <ArrowUpRight size={18} className="text-[#EF5514] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                      {item.intent}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 rule-top">
            <Link
              href={`/work/${prev.slug}`}
              className="group panel-obsidian rounded-2xl p-7 flex flex-col justify-between min-h-[132px] hover:border-white/30 transition-colors"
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
              className="group panel-cobalt rounded-2xl p-7 flex flex-col justify-between min-h-[132px] hover:border-[#EF5514]/60 transition-colors text-right items-end"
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
