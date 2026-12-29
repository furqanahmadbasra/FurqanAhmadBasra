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
import { engineeringPrinciples, identityDisciplines } from '@/data/story';

export default function HomePage() {
  const [primaryResearch, ...coreSystems] = featuredProjects;

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. ARCHITECTURAL SYNE HERO + INTERACTIVE 3D HANGING LANYARD CARD
          ===================================================================== */}
      <section className="relative pt-26 pb-14 sm:pt-30 sm:pb-18 overflow-hidden">
        {/* Zero-JS GPU CSS Radial Studio Lighting (70% Black / 20% Blue / 10% Orange) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 50% at 74% 42%, rgba(18, 0, 148, 0.34), transparent 70%), radial-gradient(ellipse 35% 35% at 82% 62%, rgba(239, 85, 20, 0.11), transparent 70%)',
          }}
        />

        <div className="frame relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
              <MiniIsoCube />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                Furqan Ahmad Basra · Applied AI &amp; Systems
              </span>
            </div>

            <h1 className="display-giant text-[clamp(2.2rem,4.4vw,4.15rem)] m-0">
              Engineering intelligence beneath the{' '}
              <span className="text-[#EF5514]">abstraction</span>.
            </h1>

            <p className="font-editorial text-xl sm:text-2xl text-white/90 m-0">
              Where low-level systems discipline meets tactile digital craft.
            </p>

            <p className="text-base sm:text-lg text-[#A1AABD] max-w-[54ch] leading-relaxed m-0">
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
      </section>

      {/* =====================================================================
          02. ETHOS — BIG SYNE + INSTRUMENT SERIF SCROLL TYPOGRAPHY
          ===================================================================== */}
      <EthosTypographySection />

      {/* =====================================================================
          02. COMPACT FEATURED RESEARCH SPLIT (TERNARY-DIAGNOSTIC)
          ===================================================================== */}
      <section className="py-14 sm:py-20 rule-top">
        <div className="frame">
          <div className="panel-cobalt rounded-3xl p-6 sm:p-9 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />
                <span className="micro-accent">Primary Research Focus</span>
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
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-6">
                <ProjectVisual
                  src={primaryResearch.visual}
                  alt={`${primaryResearch.title} spectral acoustic and ternary kernel monitor`}
                  size="featured"
                  priority
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className="micro-index text-white/65 block">
                  {categoryLabels[primaryResearch.category]} · {primaryResearch.chapter}
                </span>
                <h2 className="display-lg text-2xl sm:text-4xl m-0 group-hover:text-[#EF5514] transition-colors">
                  {primaryResearch.title}
                </h2>
                <p className="text-base sm:text-lg font-medium text-white/95 leading-snug m-0">
                  {primaryResearch.intent}
                </p>
                <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed m-0">
                  {primaryResearch.summary}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {primaryResearch.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full border border-white/15 bg-black/35 font-mono text-[11px] text-white/90"
                    >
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
          03. SELECTED SYSTEMS SHOWCASE (COMPACT, BALANCED, REALISTIC VISUALS)
          ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="frame">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 pb-6 rule-bottom">
            <RevealBlock>
              <span className="micro-accent block mb-2">Selected Systems</span>
              <h2 className="display-lg text-[clamp(1.9rem,3.8vw,3rem)] m-0">
                Built around concrete engineering constraints
              </h2>
            </RevealBlock>
            <Link href="/projects" className="btn-outline self-start sm:self-auto shrink-0">
              Full 23-System Archive <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* First 4 Flagships in Tight 2x2 Balanced Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {coreSystems.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group panel-obsidian rounded-2xl p-5 flex flex-col justify-between gap-5 hover:border-[#EF5514]/50 transition-colors"
              >
                <div className="space-y-4">
                  <ProjectVisual
                    src={project.visual}
                    alt={`${project.title} system architecture preview`}
                    size="compact"
                  />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <span className="micro-index block mb-1">
                        {categoryLabels[project.category]}
                      </span>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={19}
                      className="text-[#EF5514] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-medium text-white/90 leading-snug m-0">
                    {project.intent}
                  </p>
                  <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                    {project.purpose}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/8">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/8 font-mono text-[11px] text-[#A1AABD]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          {/* 5th Flagship as Compact Horizontal Split (Never Oversized!) */}
          {coreSystems[4] && (
            <Link
              href={`/work/${coreSystems[4].slug}`}
              className="group panel-obsidian rounded-2xl p-5 sm:p-6 mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:border-[#EF5514]/50 transition-colors"
            >
              <div className="lg:col-span-5">
                <ProjectVisual
                  src={coreSystems[4].visual}
                  alt={`${coreSystems[4].title} orchestration console preview`}
                  size="compact"
                />
              </div>
              <div className="lg:col-span-7 space-y-3">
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
                <p className="text-sm sm:text-base font-medium text-white/90 m-0">
                  {coreSystems[4].intent}
                </p>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                  {coreSystems[4].summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {coreSystems[4].tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/8 font-mono text-[11px] text-[#A1AABD]"
                    >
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
          04. ARCHITECTURAL PRINCIPLES + 3D RUBIK'S CUBE & MODULAR BOX STUDIO
          ===================================================================== */}
      <section className="band-sec py-20 sm:py-26">
        <div className="frame space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="micro-accent block mb-2">System Design Intent</span>
                <h2 className="display-lg text-[clamp(1.8rem,3.4vw,2.75rem)] m-0">
                  Principles behind the architecture
                </h2>
              </div>

              <div className="space-y-4">
                {engineeringPrinciples.map((item) => (
                  <div
                    key={item.code}
                    className="p-5 rounded-2xl border border-white/12 bg-[#07080B]/75 flex items-start gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#EF5514] pt-1 shrink-0">
                      {item.code}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl border border-white/12 bg-[#07080B]/65 p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="micro-accent">Interactive 3D Cube Permutation</span>
                  <span className="micro-index text-white/60">Three.js · Live Slices</span>
                </div>
                <RubiksCubeClient compact />
              </div>

              <div className="rounded-3xl border border-white/12 bg-[#07080B]/65 p-5 sm:p-6 space-y-3">
                <span className="micro-index text-white/75 block">
                  Modular State Matrix · Click blocks to flip
                </span>
                <KineticBoxMatrix />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. FOUR ENGINEERING DOMAINS
          ===================================================================== */}
      <section className="band-dom py-20 sm:py-26">
        <div className="frame">
          <RevealBlock className="mb-12">
            <span className="micro-accent block mb-2">Technical Scope</span>
            <h2 className="display-lg text-[clamp(1.9rem,3.6vw,2.8rem)] m-0">
              Four interlocking layers of practice
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {identityDisciplines.map((d, i) => (
              <div
                key={d.title}
                className="panel-obsidian rounded-2xl p-6 sm:p-7 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#EF5514]">0{i + 1}</span>
                  <span className="size-2 rounded-sm bg-[#120094]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-xl text-white m-0">
                  {d.title}
                </h3>
                <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                  {d.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. COMPACT ROUTE PORTALS
          ===================================================================== */}
      <section className="band-dom-lift py-16 rule-top">
        <div className="frame grid grid-cols-1 md:grid-cols-3 gap-5">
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
              tag: '3D Cube & State Toys',
              title: 'Lab',
              desc: 'Interactive Rubik’s layer permutations, ternary weight lattices, and active inquiries.',
              href: '/lab',
              style: 'panel-obsidian border-[#EF5514]/35 hover:border-[#EF5514]',
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className={`group rounded-2xl p-6 flex flex-col justify-between gap-6 transition-all ${card.style}`}
            >
              <div className="space-y-2">
                <span className="micro-accent block">{card.tag}</span>
                <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">
                  {card.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white">
                Open <ArrowUpRight size={14} className="text-[#EF5514]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
