'use client';

import { useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface LwwEntry {
  value: string;
  clock: number;
  peer: 'A' | 'B';
}

type RegisterMap = Record<'x' | 'y' | 'finish', LwwEntry>;

const INITIAL_STATE: RegisterMap = {
  x: { value: '240px', clock: 1, peer: 'A' },
  y: { value: '120px', clock: 1, peer: 'A' },
  finish: { value: 'Warm Oak', clock: 1, peer: 'A' },
};

function winsLww(incoming: LwwEntry, current: LwwEntry): boolean {
  if (incoming.clock !== current.clock) return incoming.clock > current.clock;
  return incoming.peer > current.peer;
}

function mergeMaps(a: RegisterMap, b: RegisterMap): RegisterMap {
  const keys: ('x' | 'y' | 'finish')[] = ['x', 'y', 'finish'];
  const next = { ...a };
  for (const k of keys) {
    next[k] = winsLww(b[k], a[k]) ? { ...b[k] } : { ...a[k] };
  }
  return next;
}

export function CrdtSyncProof() {
  const [partitioned, setPartitioned] = useState(true);
  const [peerA, setPeerA] = useState<RegisterMap>(INITIAL_STATE);
  const [peerB, setPeerB] = useState<RegisterMap>(INITIAL_STATE);
  const [clockA, setClockA] = useState(1);
  const [clockB, setClockB] = useState(1);
  const [log, setLog] = useState<string[]>([
    'Init: Network partitioned so you can test concurrent offline mutations before merging.',
  ]);

  const mutate = (
    peer: 'A' | 'B',
    field: 'x' | 'y' | 'finish',
    nextValue: string
  ) => {
    const nextClock = (peer === 'A' ? clockA : clockB) + 1;
    const entry: LwwEntry = { value: nextValue, clock: nextClock, peer };

    if (peer === 'A') {
      setClockA(nextClock);
      const updatedA = { ...peerA, [field]: entry };
      setPeerA(updatedA);
      if (!partitioned) {
        const merged = mergeMaps(peerB, updatedA);
        setPeerB(merged);
        setClockB((prev) => Math.max(prev, nextClock));
      }
    } else {
      setClockB(nextClock);
      const updatedB = { ...peerB, [field]: entry };
      setPeerB(updatedB);
      if (!partitioned) {
        const merged = mergeMaps(peerA, updatedB);
        setPeerA(merged);
        setClockA((prev) => Math.max(prev, nextClock));
      }
    }

    setLog((prev) => [
      `Peer ${peer} wrote ${field}="${nextValue}" @ Lamport(${nextClock}, ${peer})${
        partitioned ? ' [queued offline]' : ' [replicated live]'
      }`,
      ...prev.slice(0, 4),
    ]);
  };

  const healAndMerge = () => {
    const merged = mergeMaps(peerA, peerB);
    const syncedClock = Math.max(clockA, clockB) + 1;
    setPeerA(merged);
    setPeerB(merged);
    setClockA(syncedClock);
    setClockB(syncedClock);
    setPartitioned(false);
    setLog((prev) => [
      `CRDT Merge Converged @ Lamport(${syncedClock}): Peer A == Peer B across all registers.`,
      ...prev.slice(0, 4),
    ]);
  };

  const togglePartition = () => {
    if (partitioned) {
      healAndMerge();
    } else {
      setPartitioned(true);
      setLog((prev) => [
        'Simulated WebSocket drop: Peer A and Peer B are now mutating independently offline.',
        ...prev.slice(0, 4),
      ]);
    }
  };

  const isDiverged =
    peerA.x.value !== peerB.x.value ||
    peerA.y.value !== peerB.y.value ||
    peerA.finish.value !== peerB.finish.value;

  return (
    <div className="surface-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
            DreamHome Lock-Free Sync - Lamport Clocks &amp; LWW-Map CRDT
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono-tech text-[11px] ${
              isDiverged
                ? 'bg-[var(--signal-warn-soft)] text-[var(--signal-warn)]'
                : 'bg-[var(--signal-ok-soft)] text-[var(--signal-ok)]'
            }`}
          >
            {isDiverged ? 'Peers Diverged (Offline Edits)' : 'Converged (Identical State)'}
          </span>

          <button
            type="button"
            onClick={togglePartition}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 ${
              partitioned
                ? 'border-[var(--accent-border)] bg-[var(--accent)] text-white'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
            }`}
          >
            {partitioned ? (
              <>
                <Wifi className="size-3.5" aria-hidden="true" />
                <span>Heal &amp; Merge CRDT</span>
              </>
            ) : (
              <>
                <WifiOff className="size-3.5" aria-hidden="true" />
                <span>Cut Network (Partition)</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--border-hairline)]">
        {(
          [
            ['A', 'Peer A (Islamabad Client)', peerA, clockA],
            ['B', 'Peer B (Remote Client)', peerB, clockB],
          ] as const
        ).map(([id, title, state, clk]) => (
          <div
            key={id}
            className={`p-4 sm:p-5 ${
              id === 'A'
                ? 'border-b md:border-b-0 md:border-r border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                : 'bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex items-center justify-between font-mono-tech text-xs mb-3">
              <span className="font-medium text-[var(--ink-primary)]">{title}</span>
              <span className="text-[var(--ink-muted)]">Lamport L={clk}</span>
            </div>

            <div className="space-y-2 font-mono-tech text-xs">
              {(['x', 'y', 'finish'] as const).map((field) => (
                <div
                  key={field}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2"
                >
                  <span className="text-[var(--ink-muted)]">node.{field}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--ink-primary)] font-medium">
                      {state[field].value}
                    </span>
                    <span className="text-[10.5px] text-[var(--ink-muted)]">
                      (L:{state[field].clock},{state[field].peer})
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() =>
                  mutate(id, 'x', id === 'A' ? `${260 + clk * 12}px` : `${410 + clk * 10}px`)
                }
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                Move X ({id})
              </button>
              <button
                type="button"
                onClick={() =>
                  mutate(id, 'y', id === 'A' ? `${140 + clk * 8}px` : `${290 + clk * 8}px`)
                }
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                Move Y ({id})
              </button>
              <button
                type="button"
                onClick={() =>
                  mutate(
                    id,
                    'finish',
                    id === 'A' ? 'Brushed Basalt' : 'Matte Walnut'
                  )
                }
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                Set Material ({id})
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[var(--bg-subtle)] px-4 py-3 sm:px-5 font-mono-tech text-xs">
        <div className="text-[11px] text-[var(--ink-muted)] mb-1.5">
          CAUSAL REPLICATION LOG (TIE-BREAK: HIGHER LAMPORT CLOCK, THEN PEER ID)
        </div>
        <div className="space-y-1 text-[var(--ink-secondary)]">
          {log.map((entry, idx) => (
            <div key={idx} className="truncate">
              {idx === 0 ? '> ' : '  '}
              {entry}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
