'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

interface CorpusDoc {
  docId: number;
  title: string;
  domain: string;
  tokens: string[];
  snippet: string;
}

const SAMPLE_CORPUS: CorpusDoc[] = [
  {
    docId: 1042,
    title: 'Barrel-Partitioned Inverted Index Layout in Zero-STL C++',
    domain: 'systems/indexing',
    tokens: ['barrel', 'inverted', 'index', 'zero', 'stl', 'hash', 'posting', 'latency', 'memory'],
    snippet: 'Shards lexicon postings across 64 FNV-1a hash barrels to avoid full-heap traversal.',
  },
  {
    docId: 2189,
    title: 'Distilled Edge Acoustic Screening Without Cloud Connectivity',
    domain: 'edge-ai/slm',
    tokens: ['quantized', 'acoustic', 'distillation', 'edge', 'offline', 'slm', 'spectrogram', 'latency'],
    snippet: 'Teacher-student distillation compresses diagnostic encoders for offline CPU execution.',
  },
  {
    docId: 3094,
    title: 'Lamport Logical Clocks & Last-Writer-Wins CRDT Scene Sync',
    domain: 'distributed/crdt',
    tokens: ['lamport', 'crdt', 'websocket', 'conflict', 'distributed', 'clock', 'canvas', 'sync'],
    snippet: 'Resolves concurrent peer mutations deterministically using (clock, peerId) tuples.',
  },
  {
    docId: 4410,
    title: 'BiLSTM Sequence Intent Gating Ahead of Cross-Attention RAG',
    domain: 'ai/retrieval',
    tokens: ['intent', 'rag', 'whisper', 'quantized', 'attention', 'vector', 'reranker', 'latency'],
    snippet: 'Filters non-query live dialogue in 6ms before triggering ChromaDB vector recall.',
  },
  {
    docId: 5127,
    title: 'Fixed-Point Three-Address Code & LLVM IR Loop Hoisting',
    domain: 'systems/compiler',
    tokens: ['llvm', 'tac', 'compiler', 'dead', 'code', 'loop', 'hash', 'ssa', 'bison'],
    snippet: 'Applies constant folding, LICM, and dead-branch pruning across basic blocks.',
  },
  {
    docId: 6380,
    title: 'Hamming SEC-DED Syndrome Decoding Under Patrol Scrubbing',
    domain: 'systems/os',
    tokens: ['hamming', 'ecc', 'memory', 'parity', 'bit', 'scrubber', 'fault', 'kernel'],
    snippet: 'Repairs latent single-bit RAM upsets proactively with under 1% CPU overhead.',
  },
];

const PRESET_QUERIES = [
  'barrel hash index latency',
  'quantized edge distillation',
  'lamport crdt sync',
  'llvm tac dead code',
];

function fnv1aBarrel(term: string): { hashHex: string; barrel: number } {
  let h = 0x811c9dc5;
  for (let i = 0; i < term.length; i++) {
    h ^= term.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return {
    hashHex: '0x' + h.toString(16).toUpperCase().padStart(8, '0'),
    barrel: h & 63,
  };
}

export function BarrelSearchProof() {
  const [query, setQuery] = useState(PRESET_QUERIES[0]);

  const analysis = useMemo(() => {
    const terms = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .slice(0, 6);

    const routed = terms.map((term) => {
      const { hashHex, barrel } = fnv1aBarrel(term);
      const postings = SAMPLE_CORPUS.filter((d) =>
        d.tokens.some((tok) => tok.startsWith(term) || term.startsWith(tok))
      ).map((d) => d.docId);
      return { term, hashHex, barrel, postings };
    });

    const scored = SAMPLE_CORPUS.map((doc) => {
      let score = 0;
      const matched: string[] = [];
      for (const r of routed) {
        const exact = doc.tokens.includes(r.term);
        const prefix = !exact && doc.tokens.some((t) => t.startsWith(r.term));
        if (exact) {
          score += 2.45;
          matched.push(r.term);
        } else if (prefix) {
          score += 1.35;
          matched.push(r.term);
        }
      }
      return { doc, score: Number(score.toFixed(2)), matched };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    const touchedBarrels = new Set(routed.map((r) => r.barrel)).size;
    const skippedPct = Math.round(((64 - touchedBarrels) / 64) * 100);

    return { routed, scored, touchedBarrels, skippedPct };
  }, [query]);

  return (
    <div className="surface-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
            Axion Zero-STL C++ Search Router - 64-Barrel FNV-1a Sharding
          </span>
        </div>
        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
          Barrels Skipped: <strong className="text-[var(--signal-ok)]">{analysis.skippedPct}%</strong> ({64 - analysis.touchedBarrels}/64 untouched)
        </span>
      </div>

      <div className="border-b border-[var(--border-hairline)] p-4 sm:px-5 space-y-3">
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2">
          <Search className="size-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Test Zero-STL barrel query"
            placeholder="Type technical terms (e.g. barrel hash latency, quantized edge, lamport crdt)..."
            className="w-full bg-transparent font-mono-tech text-xs sm:text-[13px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] mr-1">Presets:</span>
          {PRESET_QUERIES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQuery(preset)}
              className={`rounded-md border px-2 py-0.5 font-mono-tech text-[11px] transition-colors duration-150 ${
                query === preset
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] p-4 sm:p-5 bg-[var(--bg-canvas)]">
          <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>OPEN-ADDRESSED LEXICON ROUTING</span>
            <span>hash &amp; 0x3F</span>
          </div>

          {analysis.routed.length === 0 ? (
            <p className="font-mono-tech text-xs text-[var(--ink-muted)] m-0">
              Enter at least one 2+ character token to inspect barrel routing.
            </p>
          ) : (
            <div className="space-y-2">
              {analysis.routed.map((r) => (
                <div
                  key={r.term}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 font-mono-tech text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[var(--ink-primary)]">&quot;{r.term}&quot;</span>
                    <span className="text-[var(--accent)]">
                      Barrel #{String(r.barrel).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                    <span>FNV-1a: {r.hashHex}</span>
                    <span>
                      Postings: [{r.postings.length ? r.postings.join(', ') : 'empty'}]
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-4 sm:p-5 bg-[var(--bg-surface)]">
          <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>RANKED POSTING INTERSECTION (TF-IDF)</span>
            <span>{analysis.scored.length} Hits (&lt;18ms target)</span>
          </div>

          {analysis.scored.length === 0 ? (
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 font-mono-tech text-xs text-[var(--ink-muted)]">
              0 postings intersected. Try terms like <code>hash</code>, <code>quantized</code>, <code>lamport</code>, or <code>llvm</code>.
            </div>
          ) : (
            <div className="space-y-2.5">
              {analysis.scored.slice(0, 3).map(({ doc, score, matched }) => (
                <div
                  key={doc.docId}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                    <span className="text-[var(--ink-muted)]">
                      DOC #{doc.docId} · {doc.domain}
                    </span>
                    <span className="text-[var(--signal-ok)]">TF-IDF {score.toFixed(2)}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                    {doc.title}
                  </div>
                  <p className="mt-1 mb-0 text-xs text-[var(--ink-secondary)] leading-relaxed">
                    {doc.snippet}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {matched.map((m) => (
                      <span
                        key={m}
                        className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-tech text-[10.5px] text-[var(--accent)]"
                      >
                        match:{m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
