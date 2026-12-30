import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RubiksCubeClient } from '@/components/visuals/RubiksCubeClient';
import { LanyardCardClient } from '@/components/visuals/LanyardCardClient';
import { KineticBoxMatrix, MiniIsoCube } from '@/components/visuals/KineticBoxes';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { EthosTypographySection, RevealBlock } from '@/components/visuals/GsapChoreography';
import { categoryLabels, featuredProjects } from '@/data/projects';
import { getHomePageJsonLd, serializeJsonLd, SITE_URL } from '@/data/seo';
import { engineeringPrinciples, identityDisciplines } from '@/data/story';

export const metadata: Metadata = {
  title:
    'Furqan Ahmad Basra (Furqan Basra) — AI Developer, Applied ML & Systems Engineer',
  description:
    'Official portfolio of Furqan Ahmad Basra (Furqan Basra), AI Developer and Systems Software Engineer building quantized edge AI, RAG retrieval engines, CRDT web platforms, and compiler toolchains.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Furqan Ahmad Basra — AI Developer & Systems Software Engineer',
    description:
      'Explore 23 AI, RAG, distributed CRDT, and C/C++ compiler systems engineered by Furqan Ahmad Basra.',
    url: SITE_URL,
    type: 'website',
  },
};

const heroPillars = [
  { code: '01', label: 'Edge & Neural Inference', detail: 'Ternary & INT8 quantization' },
  { code: '02', label: 'Retrieval Systems', detail: 'Zero-STL & cross-attention RAG' },
  { code: '03', label: 'Distributed State', detail: 'Lamport & LWW spatial CRDTs' },
  { code: '04', label: 'Compiler Toolchains', detail: 'LL(1), TAC passes & LLVM IR' },
];

export default function HomePage() {
  const [primaryResearch, ...coreSystems] = featuredProjects;
  const homeJsonLd = getHomePageJsonLd(featuredProjects);

  return (
    <div className="canvas-shell band-dom">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <SiteNav />

      {/* =====================================================================
          01. ARCHITECTURAL SYNE HERO + INTERACTIVE 3D HANGING LANYARD CARD
          ===================================================================== */}
      <section className="section-hero relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 48% at 75% 40%, rgba(18, 0, 148, 0.30), transparent 72%), radial-gradient(ellipse 32% 32% at 82% 60%, rgba(239, 85, 20, 0.09), transparent 70%)',
          }}
        />

        <div className="frame relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="eyebrow-pill">
                <MiniIsoCube />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                  Furqan Ahmad Basra · Applied AI &amp; Systems
                </span>
              </div>

              <h1 className="display-giant text-[clamp(2.15rem,3.85vw,3.65rem)] m-0">
                Engineering intelligence beneath the{' '}
                <span className="text-[#EF5514]">abstraction</span>.
              </h1>

              <p className="font-editorial text-xl sm:text-2xl text-white/90 m-0">
                Where low-level systems discipline meets tactile digital craft.
              </p>

              <p className="text-base sm:text-[1.0625rem] text-[#A1AABD] max-w-[54ch] leading-relaxed m-0">
                Designing quantized edge-inference pipelines, zero-STL retrieval engines, causal CRDT collaborative workspaces, and multi-pass compiler toolchains.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/projects" className="btn-vermilion">
                  Explore Systems <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/work" className="btn-cobalt">
                  Filter by Domain
                </Link>
                <Link href="/lab" className="btn-outline">
                  Cube &amp; State Lab
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LanyardCardClient />
            </div>
          </div>

          {/* Structured Architectural Focus Strip */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {heroPillars.map((pillar) => (
              <div key={pillar.code} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#EF5514]">
                    {pillar.code}
                  </span>
                  <span className="font-display text-sm font-semibold text-white">
                    {pillar.label}
                  </span>
                </div>
                <p className="font-mono text-xs text-[#697388] m-0">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. ETHOS — BIG SYNE + INSTRUMENT SERIF SCROLL TYPOGRAPHY
          ===================================================================== */}
      <EthosTypographySection />

      {/* =====================================================================
          03. PRIMARY RESEARCH FOCUS (TERNARY-DIAGNOSTIC)
          ===================================================================== */}
      <section className="section-pad">
        <div className="frame">
          <div className="panel-cobalt rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />
                <span className="micro-accent">02 // Primary Research Focus</span>
              </div>
              <Link
                href={`/work/${primaryResearch.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-white hover:text-[#EF5514] transition-colors"
              >
                Inspect Architecture <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <Link
              href={`/work/${primaryResearch.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-6">
                <ProjectVisual
                  src={primaryResearch.visual}
                  alt={`${primaryResearch.title} spectral acoustic and ternary kernel monitor`}
                  size="featured"
                  priority
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <span className="micro-index text-white/65 block">
                  {categoryLabels[primaryResearch.category]} · {primaryResearch.chapter}
                </span>
                <h2 className="display-lg text-[clamp(1.75rem,3vw,2.5rem)] m-0 group-hover:text-[#EF5514] transition-colors">
                  {primaryResearch.title}
                </h2>
                <p className="text-base sm:text-lg font-medium text-white/95 leading-snug m-0">
                  {primaryResearch.intent}
                </p>
                <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed m-0">
                  {primaryResearch.summary}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {primaryResearch.tech.map((t) => (
                    <span key={t} className="tech-chip !bg-black/35 !border-white/15 !text-white/90">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. SELECTED SYSTEMS SHOWCASE
          ===================================================================== */}
      <section className="section-pad rule-top">
        <div className="frame">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14 pb-7 rule-bottom">
            <RevealBlock className="space-y-2.5">
              <span className="micro-accent block">03 // Selected Systems</span>
              <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
                Built around concrete engineering constraints
              </h2>
            </RevealBlock>
            <Link href="/projects" className="btn-outline self-start sm:self-auto shrink-0">
              Full 23-System Archive <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {coreSystems.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group panel-obsidian rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#EF5514]/50 transition-colors"
              >
                <div className="space-y-5">
                  <ProjectVisual
                    src={project.visual}
                    alt={`${project.title} system architecture preview`}
                    size="compact"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="micro-index block">
                        {categoryLabels[project.category]}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-[1.35rem] text-white group-hover:text-[#EF5514] transition-colors m-0">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={19}
                      className="text-[#EF5514] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm sm:text-[0.95rem] font-medium text-white/90 leading-snug m-0">
                    {project.intent}
                  </p>
                  <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                    {project.purpose}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                  {project.tech.slice(0, 5).map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          {coreSystems[4] && (
            <Link
              href={`/work/${coreSystems[4].slug}`}
              className="group panel-obsidian rounded-2xl p-6 sm:p-8 mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#EF5514]/50 transition-colors"
            >
              <div className="lg:col-span-5">
                <ProjectVisual
                  src={coreSystems[4].visual}
                  alt={`${coreSystems[4].title} orchestration console preview`}
                  size="compact"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="micro-index">{categoryLabels[coreSystems[4].category]}</span>
                  <ArrowUpRight
                    size={19}
                    className="text-[#EF5514] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                  {coreSystems[4].title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-white/90 leading-snug m-0">
                  {coreSystems[4].intent}
                </p>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                  {coreSystems[4].summary}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
                  {coreSystems[4].tech.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* =====================================================================
          05. ARCHITECTURAL PRINCIPLES + SYMMETRIC 3D INTERACTIVE STUDIO
          ===================================================================== */}
      <section className="band-sec section-pad">
        <div className="frame space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <span className="micro-accent block">04 // System Design Intent</span>
              <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
                Principles &amp; discrete state mechanics
              </h2>
            </div>
            <Link href="/lab" className="btn-outline self-start sm:self-auto shrink-0">
              Open Interactive Lab <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Symmetric 3-Column Principles Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {engineeringPrinciples.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-white/12 bg-[#07080B]/80 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md border border-[#EF5514]/35 bg-[#EF5514]/10 font-mono text-xs font-semibold text-[#EF5514]">
                    {item.code}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                    {item.detail}
                  </p>
                </div>
                <div className="h-px w-full bg-white/[0.08]" aria-hidden="true" />
              </div>
            ))}
          </div>

          {/* Aligned Equal-Height 2-Column 3D Interactive Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-3xl border border-white/12 bg-[#07080B]/75 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="micro-accent block">3D Spatial Permutation</span>
                  <h3 className="font-display font-bold text-lg text-white m-0 mt-0.5">
                    Interactive Rubik&apos;s State Engine
                  </h3>
                </div>
                <span className="micro-index text-white/60">Three.js · Live Slices</span>
              </div>
              <RubiksCubeClient compact />
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-white/12 bg-[#07080B]/75 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div>
                  <span className="micro-accent block">Subsystem Transitions</span>
                  <h3 className="font-display font-bold text-lg text-white m-0 mt-0.5">
                    Modular State Flip Matrix
                  </h3>
                </div>
                <span className="micro-index text-white/60">3×3 Blocks</span>
              </div>
              <div className="my-auto py-1">
                <KineticBoxMatrix />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. FOUR ENGINEERING DOMAINS
          ===================================================================== */}
      <section className="band-dom section-pad">
        <div className="frame">
          <RevealBlock className="mb-12 sm:mb-14 space-y-2.5">
            <span className="micro-accent block">05 // Technical Scope</span>
            <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
              Four interlocking layers of practice
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {identityDisciplines.map((d, i) => (
              <div
                key={d.title}
                className="panel-obsidian rounded-2xl p-7 sm:p-8 space-y-3.5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <span className="font-mono text-xs font-semibold text-[#EF5514]">0{i + 1}</span>
                  <span className="size-2 rounded-sm bg-[#120094]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl text-white m-0">
                  {d.title}
                </h3>
                <p className="text-sm sm:text-[0.95rem] text-[#A1AABD] leading-relaxed m-0">
                  {d.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. ROUTE PORTALS
          ===================================================================== */}
      <section className="band-dom-lift py-20 rule-top">
        <div className="frame grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tag: 'Background & Stack',
              title: 'About',
              desc: 'Academic trajectory at NUST, NSTP cybersecurity research, and client engineering.',
              href: '/about',
              style: 'panel-obsidian hover:border-white/30',
            },
            {
              tag: '23 Documented Builds',
              title: 'Projects',
              desc: 'Complete technical archive organized across research, internships, and systems.',
              href: '/projects',
              style: 'panel-cobalt hover:border-[#EF5514]/60',
            },
            {
              tag: '3D Cube & State Lab',
              title: 'Lab',
              desc: 'Interactive Rubik’s layer permutations, ternary weight lattices, and active inquiries.',
              href: '/lab',
              style: 'panel-obsidian border-[#EF5514]/35 hover:border-[#EF5514]',
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group rounded-2xl p-7 flex flex-col justify-between gap-8 transition-all ${card.style}`}
            >
              <div className="space-y-3">
                <span className="micro-accent block">{card.tag}</span>
                <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                  {card.title}
                </h3>
                <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                  {card.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white pt-4 border-t border-white/[0.08]">
                Explore Section <ArrowUpRight size={14} className="text-[#EF5514]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
