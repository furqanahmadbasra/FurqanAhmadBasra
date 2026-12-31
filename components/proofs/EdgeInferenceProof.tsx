'use client';

import { useState } from 'react';

interface StreamSample {
  id: string;
  label: string;
  utterance: string;
  intentConfidence: number;
  gateAction: 'BYPASS_NOISE' | 'EXECUTE_EDGE_RAG';
  gateLatencyMs: number;
  totalLatencyMs: number;
  ramMb: number;
  stageNotes: {
    stage: string;
    detail: string;
    metric: string;
  }[];
  response: string;
}

const SAMPLES: StreamSample[] = [
  {
    id: 'technical-rag',
    label: 'Technical Architecture Query',
    utterance: '"How does our Lamport clock tie-break concurrent offline room edits?"',
    intentConfidence: 0.94,
    gateAction: 'EXECUTE_EDGE_RAG',
    gateLatencyMs: 6,
    totalLatencyMs: 142,
    ramMb: 384,
    stageNotes: [
      {
        stage: '1. INT8 Stream Intake',
        detail: 'Dual-channel VAD + quantized speech/token conditioning',
        metric: '28 ms',
      },
      {
        stage: '2. Sequence Intent Gate',
        detail: 'BiLSTM-Attention detects technical retrieval query (p=0.94 >= 0.65)',
        metric: '6 ms (TRIGGER)',
      },
      {
        stage: '3. Contrastive Recall + Rerank',
        detail: 'Top-24 bi-encoder hits pruned to Top-3 via Cross-Attention reranker',
        metric: '44 ms',
      },
      {
        stage: '4. Distilled SLM / Local Synthesis',
        detail: 'Passage-grounded synthesis with zero external cloud dependency',
        metric: '64 ms',
      },
    ],
    response:
      'Grounded Output [doc:crdt_spec#L42]: Concurrent register writes compare Lamport logical timestamps first; equal clocks break ties deterministically by lexicographic peerId.',
  },
  {
    id: 'casual-noise',
    label: 'Conversational Filler (Noise Gate)',
    utterance: '"Give me two seconds while I plug in my laptop charger and share screen."',
    intentConfidence: 0.08,
    gateAction: 'BYPASS_NOISE',
    gateLatencyMs: 5,
    totalLatencyMs: 29,
    ramMb: 118,
    stageNotes: [
      {
        stage: '1. INT8 Stream Intake',
        detail: 'Quantized local frame transcription buffered in ring memory',
        metric: '24 ms',
      },
      {
        stage: '2. Sequence Intent Gate',
        detail: 'BiLSTM-Attention classifies utterance as non-query filler (p=0.08 < 0.65)',
        metric: '5 ms (SKIP)',
      },
      {
        stage: '3. Vector & SLM Runtime',
        detail: 'Skipped completely - saved 100% of vector lookup & SLM compute budget',
        metric: '0 ms',
      },
    ],
    response:
      'Gate Suppressed Execution: No retrieval or language model tokens wasted on non-actionable dialogue.',
  },
  {
    id: 'offline-edge',
    label: 'Offline Edge Acoustic Screening',
    utterance: '[4 kHz Local Acoustic Frame] Crackles & asymmetric spectral energy detected',
    intentConfidence: 0.91,
    gateAction: 'EXECUTE_EDGE_RAG',
    gateLatencyMs: 4,
    totalLatencyMs: 68,
    ramMb: 210,
    stageNotes: [
      {
        stage: '1. Local Spectral Conditioning',
        detail: '4 kHz compact time-frequency tensor computed strictly on CPU',
        metric: '19 ms',
      },
      {
        stage: '2. Signal Quality Gate',
        detail: 'SNR check passed without clipping or ambient dropout',
        metric: '4 ms (VALID)',
      },
      {
        stage: '3. Distilled Quantized Student',
        detail: 'Teacher-distilled low-bitwidth encoder executes offline in L2/RAM',
        metric: '45 ms',
      },
    ],
    response:
      'Offline Decision-Support Flag: Abnormal respiratory spectral pattern flagged locally (0 bytes sent over network).',
  },
];

export function EdgeInferenceProof() {
  const [selectedId, setSelectedId] = useState(SAMPLES[0].id);
  const sample = SAMPLES.find((s) => s.id === selectedId) ?? SAMPLES[0];

  return (
    <div className="surface-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
            Edge-SLM &amp; Clutch.ai Pipeline - Intent Gating + Offline Inference
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-xs">
          <span className="text-[var(--ink-muted)]">
            Total: <strong className="text-[var(--ink-primary)]">{sample.totalLatencyMs} ms</strong>
          </span>
          <span className="text-[var(--ink-muted)]">
            Footprint: <strong className="text-[var(--signal-ok)]">{sample.ramMb} MB RAM</strong>
          </span>
        </div>
      </div>

      <div className="border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5 flex flex-wrap items-center gap-2">
        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] mr-1">
          Input Stream:
        </span>
        {SAMPLES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-md border px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 ${
              s.id === selectedId
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] p-4 sm:p-5 bg-[var(--bg-canvas)] space-y-4">
          <div>
            <div className="font-mono-tech text-[11px] text-[var(--ink-muted)] mb-1.5">
              LIVE STREAM FRAME
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--ink-primary)] leading-relaxed">
              {sample.utterance}
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 font-mono-tech text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">Gate Score</span>
              <span className="text-[var(--ink-primary)]">
                p = {sample.intentConfidence.toFixed(2)} (threshold 0.65)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">Router Decision</span>
              <span
                className={
                  sample.gateAction === 'BYPASS_NOISE'
                    ? 'text-[var(--signal-warn)]'
                    : 'text-[var(--signal-ok)]'
                }
              >
                {sample.gateAction}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-4 sm:p-5 bg-[var(--bg-surface)] space-y-3">
          <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
            EXECUTION TRACE
          </div>

          <div className="space-y-2">
            {sample.stageNotes.map((st) => (
              <div
                key={st.stage}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2"
              >
                <div>
                  <div className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                    {st.stage}
                  </div>
                  <div className="text-xs text-[var(--ink-secondary)]">{st.detail}</div>
                </div>
                <span className="font-mono-tech text-xs text-[var(--accent)] shrink-0">
                  {st.metric}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3 font-mono-tech text-xs text-[var(--ink-primary)] leading-relaxed">
            {sample.response}
          </div>
        </div>
      </div>
    </div>
  );
}
