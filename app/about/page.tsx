import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevealBlock } from '@/components/visuals/GsapChoreography';
import { MiniIsoCube } from '@/components/visuals/KineticBoxes';
import { AEO_FAQS, getFaqJsonLd, serializeJsonLd, SITE_URL } from '@/data/seo';
import {
  capabilityConstellations,
  chaptersOfJourney,
  craftSignals,
} from '@/data/story';

export const metadata: Metadata = {
  title: 'About Furqan Ahmad Basra (Furqan Basra) — AI Developer & Systems Engineer',
  description:
    'Background, NUST Computer Science education, NSTP AI/cybersecurity internship, and full-stack & compiler engineering practice of Furqan Ahmad Basra (Furqan Basra).',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Furqan Ahmad Basra — AI Developer & Systems Engineer',
    description:
      'Computer Science engineer at NUST Islamabad specializing in quantized edge AI, RAG retrieval systems, CRDT distributed apps, and C/C++ compilers.',
    url: `${SITE_URL}/about`,
    type: 'profile',
    images: [
      {
        url: '/portrait.webp',
        width: 900,
        height: 1125,
        alt: 'Furqan Ahmad Basra — AI Developer & Systems Software Engineer',
      },
    ],
  },
};

export default function AboutPage() {
  const faqJsonLd = getFaqJsonLd();

  return (
    <div className="canvas-shell band-dom">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <SiteNav />

      {/* =====================================================================
          01. STUDIO PORTRAIT & TECHNICAL IDENTITY
          ===================================================================== */}
      <section className="section-hero relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 45% at 80% 32%, rgba(18, 0, 148, 0.28), transparent 70%)',
          }}
        />

        <div className="frame relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="eyebrow-pill">
              <MiniIsoCube />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                Profile · NUST Islamabad
              </span>
            </div>

            <h1 className="display-giant text-[clamp(2.1rem,3.8vw,3.55rem)] m-0">
              Connecting low-level systems rigor with{' '}
              <span className="text-[#EF5514]">applied intelligence</span>.
            </h1>

            <p className="font-editorial text-xl sm:text-2xl text-white/85 m-0">
              From raw compiler grammars and C++ heaps to quantized neural audio.
            </p>

            <div className="space-y-4 pt-1">
              <p className="text-base sm:text-[1.05rem] text-[#A1AABD] leading-relaxed max-w-[58ch] m-0">
                I am Furqan Ahmad Basra, a final-year Computer Science undergraduate at NUST Islamabad. My engineering work spans quantized edge inference, contrastive retrieval pipelines, lock-free distributed canvases, and multi-pass compiler design.
              </p>

              <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed max-w-[58ch] m-0">
                Rather than treating models, databases, and user interfaces as isolated silos, I focus on end-to-end system coherence—where data representation, memory layout, and interactive clarity reinforce one another.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px] panel-obsidian rounded-3xl p-3.5 space-y-3.5">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#0D0F15]">
                <Image
                  src="/portrait.webp"
                  alt="Furqan Ahmad Basra"
                  fill
                  sizes="(max-width: 1024px) 360px, 360px"
                  className="object-cover object-top"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
                />
              </div>

              <div className="px-2 pb-1 flex items-center justify-between gap-3">
                <div>
                  <span className="font-display font-bold text-sm text-white block">
                    Furqan Ahmad Basra
                  </span>
                  <span className="font-mono text-[11px] text-[#A1AABD]">
                    B.S. Computer Science · NUST
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] text-white/80">
                  <span className="size-1.5 rounded-full bg-[#EF5514]" aria-hidden="true" />
                  ISB
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. APPLIED PRACTICE & ENVIRONMENTS
          ===================================================================== */}
      <section className="band-sec section-pad">
        <div className="frame">
          <RevealBlock className="mb-12 sm:mb-14 space-y-2.5">
            <span className="micro-accent block">01 // Experience &amp; Practice</span>
            <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
              Environments where these systems ship
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {craftSignals.map((sig, i) => (
              <article
                key={sig.role}
                className="rounded-2xl border border-white/12 bg-[#080A10]/85 p-7 flex flex-col justify-between gap-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08] font-mono text-[11px] text-[#A1AABD]">
                    <span>{sig.place}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white">
                      {sig.time}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white m-0">
                    {sig.role}
                  </h3>
                  <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                    {sig.line}
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className={`h-1 w-12 rounded-full ${
                    i === 0 ? 'bg-[#EF5514]' : i === 1 ? 'bg-[#3A2AEB]' : 'bg-white'
                  }`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. FOUR-STAGE PROGRESSION
          ===================================================================== */}
      <section className="band-dom section-pad">
        <div className="frame">
          <RevealBlock className="mb-12 sm:mb-14 space-y-2.5">
            <span className="micro-accent block">02 // Progression</span>
            <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
              Technical evolution across layers
            </h2>
          </RevealBlock>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {chaptersOfJourney.map((ch, i) => (
              <div
                key={ch.period}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-baseline"
              >
                <div className="md:col-span-3 flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#EF5514]">0{i + 1}</span>
                  <span className="micro-index text-white/80">{ch.period}</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                    {ch.heading}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm sm:text-[0.95rem] text-[#A1AABD] leading-relaxed m-0">
                    {ch.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. TECHNICAL STACK MATRIX
          ===================================================================== */}
      <section className="band-dom-lift section-pad rule-top">
        <div className="frame">
          <RevealBlock className="mb-12 sm:mb-14 space-y-2.5">
            <span className="micro-accent block">03 // Technical Inventory</span>
            <h2 className="display-lg text-[clamp(1.8rem,3.2vw,2.65rem)] m-0">
              Core languages, runtimes &amp; toolchains
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilityConstellations.map((group) => (
              <div key={group.name} className="panel-obsidian rounded-2xl p-7">
                <h3 className="font-display font-bold text-base text-white m-0 pb-4 mb-5 border-b border-white/[0.08] flex items-center gap-2.5">
                  <span className="size-2 rounded-sm bg-[#EF5514]" aria-hidden="true" />
                  {group.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-chip !text-[#E2E8F0]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-14 rule-top">
            <RevealBlock className="mb-8 space-y-2">
              <span className="micro-accent block">04 // Quick Profile Reference</span>
              <h2 className="display-lg text-[clamp(1.6rem,2.6vw,2.2rem)] m-0">
                Common questions about my engineering work
              </h2>
            </RevealBlock>

            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#080A10]/85 overflow-hidden">
              {AEO_FAQS.map((item) => (
                <details key={item.question} className="group p-6">
                  <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-display font-semibold text-base sm:text-lg text-white">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm text-[#EF5514] transition-transform duration-200 group-open:rotate-45 shrink-0"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3.5 text-sm sm:text-[0.95rem] text-[#A1AABD] leading-relaxed max-w-[74ch] m-0">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3.5">
            <Link href="/projects" className="btn-vermilion">
              Explore Archive <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
