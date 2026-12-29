'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RubiksCubeClient } from '@/components/visuals/RubiksCubeClient';
import { KineticBoxMatrix, MiniIsoCube } from '@/components/visuals/KineticBoxes';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { projects } from '@/data/projects';

const labSpecimens = [
  'ternary-diagnostic',
  'ecc-simulator',
  'compiler',
  'tic-tac-toe',
]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

const activeInquiries = [
  {
    title: 'Ternary Bio-Acoustic Quantization',
    line: 'Preserving high-frequency pulmonary crackle boundaries when distilled convolutional weights discretize strictly into {-1, 0, +1}.',
  },
  {
    title: 'Cross-Attention Neural Reranking',
    line: 'Minimizing second-stage token scoring latency behind domain-adapted bi-encoder vector lookups for local RAG.',
  },
  {
    title: 'Causal CRDT Tombstone Compaction',
    line: 'Bounding metadata growth across long-lived Lamport-ordered collaborative spatial sessions.',
  },
  {
    title: 'Zero-Copy Native Extensions',
    line: 'Bridging Python ML ergonomics with custom C++ / Rust memory indexers and LSH shingling kernels.',
  },
];

type TernaryVal = -1 | 0 | 1;

const INITIAL_GRID: TernaryVal[] = [
  1, 0, -1, 1, 0,
  -1, 1, 1, 0, -1,
  0, -1, 0, 1, 1,
  1, 1, -1, 0, -1,
  -1, 0, 1, -1, 0,
];

export default function LabPage() {
  const [grid, setGrid] = useState<TernaryVal[]>(INITIAL_GRID);

  const cycleCell = (idx: number) => {
    setGrid((prev) =>
      prev.map((v, i) => {
        if (i !== idx) return v;
        return v === -1 ? 0 : v === 0 ? 1 : -1;
      })
    );
  };

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. INTERACTIVE 3D RUBIK'S CUBE & STATE PLAYGROUND HERO
          ===================================================================== */}
      <section className="section-hero relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 50% at 75% 35%, rgba(18, 0, 148, 0.30), transparent 70%)',
          }}
        />

        <div className="frame relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="eyebrow-pill">
              <MiniIsoCube />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
                Interactive Systems Lab
              </span>
            </div>
            <h1 className="display-giant text-[clamp(2.05rem,3.7vw,3.45rem)] m-0">
              Discrete states, permutations &amp;{' '}
              <span className="text-[#EF5514]">active research</span>.
            </h1>
            <p className="text-base text-[#A1AABD] leading-relaxed max-w-[52ch] m-0">
              Explore live 3D Rubik&apos;s layer permutations, modular state-block transitions, and the ternary weight discretization concept behind my edge-AI work.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="panel-obsidian rounded-3xl p-5 sm:p-6">
              <RubiksCubeClient compact />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. EQUAL-HEIGHT DUAL INTERACTIVE STUDIO
          ===================================================================== */}
      <section className="band-sec section-pad">
        <div className="frame grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: 3D Flipping Modular Box Matrix */}
          <div className="rounded-3xl border border-white/12 bg-[#07080B]/78 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3 pb-5 border-b border-white/[0.08]">
              <span className="micro-accent block">01 // Modular State Blocks</span>
              <h2 className="display-lg text-2xl sm:text-[1.75rem] m-0">
                3D subsystem flip matrix
              </h2>
              <p className="text-sm text-[#A1AABD] max-w-[46ch] leading-relaxed m-0">
                Click any block to rotate its 3D state across Obsidian, Cobalt, and Signal layers.
              </p>
            </div>
            <div className="my-auto">
              <KineticBoxMatrix />
            </div>
          </div>

          {/* Right: 5x5 Ternary Kernel Discretization Matrix */}
          <div className="rounded-3xl border border-white/12 bg-[#07080B]/78 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3 pb-5 border-b border-white/[0.08]">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="micro-accent block">02 // Ternary Kernel Lattice</span>
                  <h2 className="display-lg text-2xl sm:text-[1.75rem] m-0">
                    Weight alphabet {'{-1, 0, +1}'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGrid(INITIAL_GRID)}
                  className="btn-outline !min-h-[36px] !px-3.5 !text-xs shrink-0"
                >
                  <RotateCcw size={13} aria-hidden="true" /> Reset
                </button>
              </div>
              <p className="text-sm text-[#A1AABD] max-w-[48ch] leading-relaxed m-0">
                Tap cells to toggle discrete kernel states—replacing floating-point multiplications with pure integer accumulation.
              </p>
            </div>

            <div
              className="grid grid-cols-5 gap-2.5 max-w-[390px] w-full p-4 rounded-2xl border border-white/10 bg-[#0B0E16] my-auto"
              role="group"
              aria-label="Interactive ternary weight lattice"
            >
              {grid.map((val, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => cycleCell(idx)}
                  aria-label={`Kernel cell ${idx + 1}, value ${val}`}
                  className={`aspect-square rounded-xl font-mono text-sm font-semibold transition-transform duration-150 active:scale-90 flex items-center justify-center ${
                    val === 1
                      ? 'bg-[#EF5514] text-white'
                      : val === -1
                      ? 'bg-[#120094] text-white border border-[#4D3BFF]/60'
                      : 'bg-[#12151E] text-[#697388] border border-white/10'
                  }`}
                >
                  {val === 1 ? '+1' : val === -1 ? '-1' : '0'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. ACTIVE RESEARCH INQUIRIES
          ===================================================================== */}
      <section className="band-dom section-pad">
        <div className="frame">
          <div className="mb-12 space-y-2.5">
            <span className="micro-accent block">03 // Research Notes</span>
            <h2 className="display-lg text-[clamp(1.75rem,3vw,2.45rem)] m-0">
              Problems currently under investigation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeInquiries.map((note, idx) => (
              <div key={note.title} className="panel-obsidian rounded-2xl p-7 space-y-3">
                <span className="font-mono text-xs font-semibold text-[#EF5514] block">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                  {note.title}
                </h3>
                <p className="text-sm text-[#A1AABD] leading-relaxed m-0">
                  {note.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. FOUNDATIONAL & EXPERIMENTAL SPECIMENS
          ===================================================================== */}
      <section className="band-dom-lift section-pad rule-top">
        <div className="frame">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2.5">
              <span className="micro-accent block">04 // Systems Specimens</span>
              <h2 className="display-lg text-[clamp(1.75rem,3vw,2.45rem)] m-0">
                Low-level &amp; research implementations
              </h2>
            </div>
            <Link href="/projects" className="btn-outline self-start sm:self-auto shrink-0">
              All 23 Systems <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {labSpecimens.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group panel-obsidian rounded-2xl p-6 flex flex-col gap-4 hover:border-[#EF5514]/50 transition-colors"
              >
                <ProjectVisual
                  src={p.visual}
                  alt={`${p.title} system viewport`}
                  size="compact"
                />
                <div className="flex items-center justify-between gap-3 pt-1">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#EF5514] transition-colors m-0">
                    {p.title}
                  </h3>
                  <ArrowUpRight size={18} className="text-[#EF5514] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-[#A1AABD] leading-relaxed m-0">{p.intent}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
