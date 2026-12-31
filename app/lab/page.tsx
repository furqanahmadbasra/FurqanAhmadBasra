import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CompilerPassProof } from '@/components/proofs/CompilerPassProof';
import { BarrelSearchProof } from '@/components/proofs/BarrelSearchProof';
import { CrdtSyncProof } from '@/components/proofs/CrdtSyncProof';
import { EdgeInferenceProof } from '@/components/proofs/EdgeInferenceProof';
import { HammingEccProof } from '@/components/proofs/HammingEccProof';
import { RubiksCubeClient } from '@/components/visuals/RubiksCubeClient';

export default function LabPage() {
  return (
    <div className="canvas-shell">
      <SiteNav />

      <main>
        <section className="hero-block rule-bottom">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="space-y-2">
                <span className="rail-label block">Interactive Workbench</span>
                <p className="text-xs text-[var(--ink-muted)] m-0">
                  6 live browser sandboxes executing real algorithms.
                </p>
              </div>
            </aside>

            <div className="space-y-5">
              <h1 className="heading-hero max-w-3xl m-0">
                Test the systems directly by mutating inputs, flipping bits, and partitioning peers.
              </h1>
              <p className="prose-lead m-0">
                Inspired by design-engineering craft pages: every specimen below models an actual mechanism from my NUST systems, distributed computing, and Edge AI coursework and research.
              </p>

              <nav
                aria-label="Jump to workbench"
                className="flex flex-wrap gap-2 pt-2 font-mono-tech text-xs"
              >
                <a href="#edge-workbench" className="btn-secondary h-8 px-3 text-xs">
                  Edge-SLM &amp; RAG Gate
                </a>
                <a href="#compiler-workbench" className="btn-secondary h-8 px-3 text-xs">
                  LLVM IR Optimizer
                </a>
                <a href="#barrel-workbench" className="btn-secondary h-8 px-3 text-xs">
                  Zero-STL Barrel Router
                </a>
                <a href="#crdt-workbench" className="btn-secondary h-8 px-3 text-xs">
                  Lamport CRDT Sync
                </a>
                <a href="#ecc-workbench" className="btn-secondary h-8 px-3 text-xs">
                  Hamming SEC-DED RAM
                </a>
                <a href="#spatial-workbench" className="btn-secondary h-8 px-3 text-xs">
                  3D State Cube
                </a>
              </nav>
            </div>
          </div>
        </section>

        {/* 1. Edge AI & Intent Gate */}
        <section id="edge-workbench" className="section-block rule-bottom scroll-mt-16">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 01</span>
                <h2 className="heading-title m-0">Edge-SLM &amp; Intent Gate</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Demonstrates why gating live streams with a 6ms compact classifier saves compute before vector recall or offline distilled SLM inference.
                </p>
                <Link
                  href="/work/clutch-ai"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div>
              <EdgeInferenceProof />
            </div>
          </div>
        </section>

        {/* 2. Compiler Pass Optimizer */}
        <section
          id="compiler-workbench"
          className="section-block rule-bottom bg-[var(--bg-subtle)] scroll-mt-16"
        >
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 02</span>
                <h2 className="heading-title m-0">Multi-Pass IR Optimizer</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Toggle Constant Folding, Propagation, Loop-Invariant Code Motion, and Dead Code Elimination across Three-Address Code blocks.
                </p>
                <Link
                  href="/work/compiler"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div>
              <CompilerPassProof />
            </div>
          </div>
        </section>

        {/* 3. Zero-STL 64-Barrel Search */}
        <section id="barrel-workbench" className="section-block rule-bottom scroll-mt-16">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 03</span>
                <h2 className="heading-title m-0">64-Barrel Hash Router</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Bit-exact FNV-1a barrel routing from Axion, showing how partitioning skips 90%+ of index memory on multi-term queries.
                </p>
                <Link
                  href="/work/search-engine"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div>
              <BarrelSearchProof />
            </div>
          </div>
        </section>

        {/* 4. Lamport CRDT Partition Simulator */}
        <section
          id="crdt-workbench"
          className="section-block rule-bottom bg-[var(--bg-subtle)] scroll-mt-16"
        >
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 04</span>
                <h2 className="heading-title m-0">Lamport CRDT Convergence</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Disconnect two spatial canvas peers, mutate overlapping fields offline, and verify lock-free convergence when the link heals.
                </p>
                <Link
                  href="/work/dreamhome"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div>
              <CrdtSyncProof />
            </div>
          </div>
        </section>

        {/* 5. Hamming SEC-DED Memory Scrubber */}
        <section id="ecc-workbench" className="section-block rule-bottom scroll-mt-16">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 05</span>
                <h2 className="heading-title m-0">Hamming SEC-DED Scrubber</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Click physical memory bit cells to inject single or double bit-flips and watch syndrome decoding repair single errors in place.
                </p>
                <Link
                  href="/work/ecc-simulator"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div>
              <HammingEccProof />
            </div>
          </div>
        </section>

        {/* 6. 3D Spatial Permutation Cube */}
        <section id="spatial-workbench" className="section-block scroll-mt-16">
          <div className="frame editorial-grid">
            <aside className="editorial-rail">
              <div className="editorial-rail-sticky space-y-2">
                <span className="rail-label block">Specimen 06</span>
                <h2 className="heading-title m-0">3D State-Space Permuter</h2>
                <p className="text-xs text-[var(--ink-secondary)] m-0 leading-relaxed">
                  Isolated WebGL group-permutation sandbox built in Three.js. Drag to orbit or queue orthogonal matrix layer rotations.
                </p>
              </div>
            </aside>
            <div className="surface-panel p-5 sm:p-6 bg-[var(--bg-subtle)]">
              <RubiksCubeClient />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
