'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CompilerPassProof } from '@/components/proofs/CompilerPassProof';
import { BarrelSearchProof } from '@/components/proofs/BarrelSearchProof';
import { CrdtSyncProof } from '@/components/proofs/CrdtSyncProof';
import { EdgeInferenceProof } from '@/components/proofs/EdgeInferenceProof';

const WORKBENCH_TABS = [
  {
    id: 'edge-rag',
    label: 'Edge-SLM & Speech Gate',
    slug: 'clutch-ai',
    caption:
      'Test how a 6ms BiLSTM-Attention gate suppresses conversational noise before executing vector retrieval or offline distilled edge inference.',
  },
  {
    id: 'compiler',
    label: 'C-to-LLVM IR Optimizer',
    slug: 'compiler',
    caption:
      'Toggle real Constant Folding, Propagation, Loop-Invariant Code Motion, and Dead Branch passes to inspect SSA instruction reduction.',
  },
  {
    id: 'barrel-search',
    label: 'Zero-STL C++ Barrel Search',
    slug: 'search-engine',
    caption:
      'Type any query to trace FNV-1a 64-barrel hash sharding and sorted inverted posting-list intersections without STL containers.',
  },
  {
    id: 'crdt',
    label: 'Lamport CRDT Sync',
    slug: 'dreamhome',
    caption:
      'Mutate two disconnected peers concurrently offline, then heal the network to verify deterministic Last-Writer-Wins convergence.',
  },
] as const;

export function FlagshipWorkbench() {
  const [activeTab, setActiveTab] = useState<(typeof WORKBENCH_TABS)[number]['id']>('edge-rag');
  const current = WORKBENCH_TABS.find((t) => t.id === activeTab) ?? WORKBENCH_TABS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div
          role="tablist"
          aria-label="Executable engineering proofs"
          className="flex flex-wrap items-center gap-1.5"
        >
          {WORKBENCH_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-[13px] font-medium transition-colors duration-150 ${
                  active
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workbench-active-tab"
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <Link
          href={`/work/${current.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] hover:underline w-fit"
        >
          <span>Read full architecture spec</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <p className="prose-body m-0 text-sm">{current.caption}</p>

      <div>
        {activeTab === 'edge-rag' && <EdgeInferenceProof />}
        {activeTab === 'compiler' && <CompilerPassProof />}
        {activeTab === 'barrel-search' && <BarrelSearchProof />}
        {activeTab === 'crdt' && <CrdtSyncProof />}
      </div>
    </div>
  );
}
