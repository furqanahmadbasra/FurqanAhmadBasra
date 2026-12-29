'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

/* Lightweight GPU-composited 3D CSS Modular Box Matrix — interactive click/hover state blocks */
const INITIAL_BOXES = [
  { id: '01', label: 'AST → IR', state: 0, flips: 0 },
  { id: '02', label: 'TERNARY', state: 1, flips: 0 },
  { id: '03', label: 'CRDT', state: 2, flips: 0 },
  { id: '04', label: 'LEXICON', state: 0, flips: 0 },
  { id: '05', label: 'RERANK', state: 2, flips: 0 },
  { id: '06', label: 'SEC-DED', state: 1, flips: 0 },
  { id: '07', label: 'ASR · VAD', state: 0, flips: 0 },
  { id: '08', label: 'LSH · DAG', state: 1, flips: 0 },
  { id: '09', label: 'ANOMALY', state: 2, flips: 0 },
];

const STATE_STYLES = [
  {
    bg: 'bg-[#11141D]',
    border: 'border-white/12',
    text: 'text-white',
    dot: 'bg-white/50',
    tag: 'OBSIDIAN',
  },
  {
    bg: 'bg-[#120094]',
    border: 'border-[#4836FF]/60',
    text: 'text-white',
    dot: 'bg-white',
    tag: 'COBALT',
  },
  {
    bg: 'bg-[#EF5514]',
    border: 'border-[#FF814D]/70',
    text: 'text-white',
    dot: 'bg-[#07080B]',
    tag: 'SIGNAL',
  },
];

export function KineticBoxMatrix() {
  const [boxes, setBoxes] = useState(INITIAL_BOXES);

  const flipBox = (idx: number) => {
    setBoxes((prev) =>
      prev.map((b, i) =>
        i === idx ? { ...b, state: (b.state + 1) % 3, flips: b.flips + 1 } : b
      )
    );
  };

  const cycleAll = () => {
    setBoxes((prev) =>
      prev.map((b, i) => ({
        ...b,
        state: (b.state + 1 + (i % 2)) % 3,
        flips: b.flips + 1,
      }))
    );
  };

  return (
    <div className="space-y-4">
      <div
        className="grid grid-cols-3 gap-3 max-w-[420px]"
        style={{ perspective: 900 }}
        role="group"
        aria-label="Interactive modular box state matrix"
      >
        {boxes.map((box, idx) => {
          const st = STATE_STYLES[box.state];
          return (
            <motion.button
              key={box.id}
              type="button"
              onClick={() => flipBox(idx)}
              whileHover={{ y: -4, rotateX: 8 }}
              whileTap={{ scale: 0.94 }}
              animate={{ rotateY: box.flips * 180 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              className="relative aspect-square rounded-2xl text-left"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front Face (even flips) */}
              <span
                className={`absolute inset-0 rounded-2xl border p-3.5 flex flex-col justify-between shadow-[0_14px_30px_-14px_rgba(0,0,0,0.85)] ${st.bg} ${st.border} ${st.text}`}
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                <span className="flex items-center justify-between w-full">
                  <span className="font-mono text-[10px] opacity-70">{box.id}</span>
                  <span className={`size-2 rounded-sm ${st.dot}`} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-tight">
                  {box.label}
                </span>
              </span>

              {/* Back Face (odd flips — counter-rotated 180deg in 3D so text is always upright) */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-2xl border p-3.5 flex flex-col justify-between shadow-[0_14px_30px_-14px_rgba(0,0,0,0.85)] ${st.bg} ${st.border} ${st.text}`}
                style={{
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <span className="flex items-center justify-between w-full">
                  <span className="font-mono text-[10px] opacity-70">{box.id}</span>
                  <span className={`size-2 rounded-sm ${st.dot}`} />
                </span>
                <span className="font-mono text-xs font-semibold tracking-tight">
                  {box.label}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={cycleAll}
        className="font-mono text-xs text-[#A1AABD] hover:text-[#EF5514] transition-colors"
      >
        ↻ Permute all blocks
      </button>
    </div>
  );
}

/* Subtle decorative 3D Wire/Solid Mini Cube cluster for section headers */
export function MiniIsoCube() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-1.5 align-middle select-none"
    >
      <span className="size-2.5 rounded-[3px] bg-[#EF5514] inline-block transition-transform duration-300 group-hover:rotate-45" />
      <span className="size-2.5 rounded-[3px] bg-[#120094] border border-white/25 inline-block" />
      <span className="size-2.5 rounded-[3px] bg-white/90 inline-block" />
    </span>
  );
}
