'use client';

import { useMemo, useState } from 'react';

/* 13-bit SEC-DED word: index 0 = overall parity P0, indices 1..12 = standard Hamming(12,8)
   Parity positions: 1, 2, 4, 8. Data positions: 3, 5, 6, 7, 9, 10, 11, 12. */
const DATA_POSITIONS = [3, 5, 6, 7, 9, 10, 11, 12];
const PARITY_POSITIONS = [1, 2, 4, 8];

function encodeSecDed(byteVal: number): number[] {
  const bits = new Array<number>(13).fill(0);
  DATA_POSITIONS.forEach((pos, idx) => {
    bits[pos] = (byteVal >> (7 - idx)) & 1;
  });
  for (const p of PARITY_POSITIONS) {
    let xor = 0;
    for (let i = 1; i <= 12; i++) {
      if ((i & p) !== 0) xor ^= bits[i];
    }
    bits[p] = xor;
  }
  let total = 0;
  for (let i = 1; i <= 12; i++) total ^= bits[i];
  bits[0] = total;
  return bits;
}

const CLEAN_WORD = encodeSecDed(0b01001110); // ASCII 'N' (0x4E)

export function HammingEccProof() {
  const [bits, setBits] = useState<number[]>(CLEAN_WORD);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [lastAction, setLastAction] = useState<string>(
    'Clean 13-bit SEC-DED word loaded (ASCII 0x4E). Click any bit cell below to inject a cosmic-ray bit flip.'
  );

  const diagnostic = useMemo(() => {
    let syndrome = 0;
    for (const p of PARITY_POSITIONS) {
      let xor = 0;
      for (let i = 1; i <= 12; i++) {
        if ((i & p) !== 0) xor ^= bits[i];
      }
      if (xor !== 0) syndrome |= p;
    }
    let overallParity = 0;
    for (let i = 0; i <= 12; i++) overallParity ^= bits[i];

    let status: 'CLEAN' | 'SINGLE_BIT_CORRECTABLE' | 'DOUBLE_BIT_DETECTED' = 'CLEAN';
    if (syndrome === 0 && overallParity === 0) {
      status = 'CLEAN';
    } else if (overallParity === 1) {
      status = 'SINGLE_BIT_CORRECTABLE';
    } else {
      status = 'DOUBLE_BIT_DETECTED';
    }

    return { syndrome, overallParity, status };
  }, [bits]);

  const flipBit = (idx: number) => {
    setBits((prev) => {
      const next = [...prev];
      next[idx] = next[idx] ^ 1;
      return next;
    });
    setFlippedIndices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
    setLastAction(`Injected bit-flip at physical position [${idx}].`);
  };

  const runPatrolScrub = () => {
    if (diagnostic.status === 'CLEAN') {
      setLastAction('Patrol scrubber sweep complete: 0 parity anomalies detected.');
      return;
    }
    if (diagnostic.status === 'SINGLE_BIT_CORRECTABLE') {
      const target = diagnostic.syndrome;
      setBits((prev) => {
        const next = [...prev];
        next[target] = next[target] ^ 1;
        return next;
      });
      setFlippedIndices([]);
      setLastAction(
        `Patrol Scrubber repaired single-bit upset at bit [${target}] in place using syndrome 0b${target
          .toString(2)
          .padStart(4, '0')}.`
      );
      return;
    }
    setLastAction(
      'SEC-DED Double-Bit Fault Trap raised (Syndrome != 0, Overall Parity == 0). Halting silent corruption and resetting clean page.'
    );
    setBits(CLEAN_WORD);
    setFlippedIndices([]);
  };

  const resetWord = () => {
    setBits(CLEAN_WORD);
    setFlippedIndices([]);
    setLastAction('Memory word restored to clean encoded 0x4E.');
  };

  return (
    <div className="surface-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
            OS Memory Scrubber - Hamming (12,8) SEC-DED Bit-Flip Simulator
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runPatrolScrub}
            className="rounded-md bg-[var(--accent)] px-3 py-1 font-mono-tech text-xs font-medium text-white hover:bg-[var(--accent-hover)] transition-colors duration-150"
          >
            Run Patrol Scrubber
          </button>
          <button
            type="button"
            onClick={resetWord}
            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5">
          {bits.map((bit, idx) => {
            const isParity = idx === 0 || PARITY_POSITIONS.includes(idx);
            const isCorrupted = flippedIndices.includes(idx);
            const isSyndromePointed =
              diagnostic.status === 'SINGLE_BIT_CORRECTABLE' && diagnostic.syndrome === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => flipBit(idx)}
                className={`flex flex-col items-center justify-center rounded-lg border py-2.5 font-mono-tech transition-colors duration-150 ${
                  isCorrupted
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : isSyndromePointed
                    ? 'border-[var(--signal-warn)] bg-[var(--signal-warn-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="text-[10px] text-[var(--ink-muted)]">
                  {idx === 0 ? 'P0' : isParity ? `P${idx}` : `D${idx}`}
                </span>
                <span className="mt-0.5 text-sm font-semibold">{bit}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono-tech text-xs">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
            <div className="text-[11px] text-[var(--ink-muted)]">Syndrome Vector</div>
            <div className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
              0b{diagnostic.syndrome.toString(2).padStart(4, '0')} (pos {diagnostic.syndrome})
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
            <div className="text-[11px] text-[var(--ink-muted)]">Overall Parity (P0)</div>
            <div className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
              {diagnostic.overallParity === 0 ? '0 (Even)' : '1 (Odd Upset)'}
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
            <div className="text-[11px] text-[var(--ink-muted)]">Controller Verdict</div>
            <div
              className={`mt-1 text-sm font-medium ${
                diagnostic.status === 'CLEAN'
                  ? 'text-[var(--signal-ok)]'
                  : diagnostic.status === 'SINGLE_BIT_CORRECTABLE'
                  ? 'text-[var(--signal-warn)]'
                  : 'text-[var(--accent)]'
              }`}
            >
              {diagnostic.status}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--ink-secondary)]">
          &gt; {lastAction}
        </div>
      </div>
    </div>
  );
}
