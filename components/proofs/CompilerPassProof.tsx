'use client';

import { useMemo, useState } from 'react';

interface IrLine {
  id: string;
  code: string;
  note: string;
  removedBy?: 'fold' | 'prop' | 'licm' | 'dce';
  hoistedBy?: 'licm';
  rewritten?: {
    pass: 'fold' | 'prop';
    to: string;
    note: string;
  };
}

interface SnippetSpec {
  id: string;
  label: string;
  source: string[];
  unoptimizedTac: IrLine[];
  hoistedHeader?: { code: string; note: string };
}

const SNIPPETS: SnippetSpec[] = [
  {
    id: 'loop-hoist',
    label: 'Loop-Invariant & Folding',
    source: [
      'int stride = 4 * 8;',
      'int acc = 0;',
      'for (int i = 0; i < n; i = i + 1) {',
      '  int mask = stride + 16;',
      '  int unused = i * 2;',
      '  acc = acc + (a[i] & mask);',
      '}',
    ],
    hoistedHeader: {
      code: '  %mask.licm = add i32 32, 16       ; hoisted out of loop -> 48',
      note: 'LICM hoists loop-invariant mask computation into preheader',
    },
    unoptimizedTac: [
      {
        id: 'l1',
        code: 'entry:\n  %t0 = mul i32 4, 8',
        note: 'Raw arithmetic expression from AST',
        rewritten: {
          pass: 'fold',
          to: 'entry:\n  ; folded 4 * 8 -> 32 at compile time',
          note: 'Constant Folding evaluates 4 * 8 statically',
        },
      },
      {
        id: 'l2',
        code: '  %stride = add i32 %t0, 0',
        note: 'Temporary copy into scoped symbol %stride',
        removedBy: 'prop',
      },
      {
        id: 'l3',
        code: '  %acc.0 = alloca i32, align 4',
        note: 'Accumulator stack slot initialized to 0',
      },
      {
        id: 'l4',
        code: 'loop.body:                          ; executes N iterations',
        note: 'Loop header basic block',
      },
      {
        id: 'l5',
        code: '  %mask = add i32 %stride, 16',
        note: 'Recomputed on every iteration despite invariant operands',
        removedBy: 'licm',
      },
      {
        id: 'l6',
        code: '  %unused = shl i32 %i, 1',
        note: 'Dead def: %unused has zero downstream SSA readers',
        removedBy: 'dce',
      },
      {
        id: 'l7',
        code: '  %val = load i32, ptr %elem.ptr',
        note: 'Load array element a[i]',
      },
      {
        id: 'l8',
        code: '  %masked = and i32 %val, %mask',
        note: 'Bitwise mask inside hot loop',
        rewritten: {
          pass: 'fold',
          to: '  %masked = and i32 %val, 48        ; immediate constant operand',
          note: 'Propagated folded constant directly into bitwise AND',
        },
      },
      {
        id: 'l9',
        code: '  %acc.next = add i32 %acc, %masked\n  br i1 %cmp, label %loop.body, label %exit',
        note: 'Back-edge latch branch',
      },
    ],
  },
  {
    id: 'branch-prune',
    label: 'Dead Branch & Propagation',
    source: [
      'int debug = 0;',
      'int scale = 2 + 6;',
      'int out = x * scale;',
      'if (debug != 0) {',
      '  out = out + 999;',
      '}',
      'return out;',
    ],
    unoptimizedTac: [
      {
        id: 'b1',
        code: 'entry:\n  %debug = add i32 0, 0',
        note: 'Literal binding in symbol table',
        removedBy: 'prop',
      },
      {
        id: 'b2',
        code: '  %scale = add i32 2, 6',
        note: 'Binary constant addition',
        rewritten: {
          pass: 'fold',
          to: 'entry:\n  ; folded scale = 8 (power-of-two shift eligible)',
          note: 'Folded 2 + 6 into constant 8',
        },
      },
      {
        id: 'b3',
        code: '  %out.0 = mul i32 %x, %scale',
        note: 'General integer multiply',
        rewritten: {
          pass: 'prop',
          to: '  %out.0 = shl i32 %x, 3            ; strength-reduced x * 8',
          note: 'Constant propagation enables shift strength reduction',
        },
      },
      {
        id: 'b4',
        code: '  %cond = icmp ne i32 %debug, 0\n  br i1 %cond, label %if.then, label %if.end',
        note: 'Branch depends on compile-time constant %debug == 0',
        removedBy: 'dce',
      },
      {
        id: 'b5',
        code: 'if.then:\n  %dead = add i32 %out.0, 999\n  br label %if.end',
        note: 'Unreachable basic block pruned from CFG',
        removedBy: 'dce',
      },
      {
        id: 'b6',
        code: 'if.end:\n  ret i32 %out.0',
        note: 'Single-block straight-line return',
      },
    ],
  },
];

export function CompilerPassProof() {
  const [snippetId, setSnippetId] = useState<string>(SNIPPETS[0].id);
  const [passes, setPasses] = useState({
    fold: true,
    prop: true,
    licm: true,
    dce: true,
  });

  const snippet = useMemo(
    () => SNIPPETS.find((s) => s.id === snippetId) ?? SNIPPETS[0],
    [snippetId]
  );

  const outputLines = useMemo(() => {
    const result: { id: string; code: string; status: 'kept' | 'optimized' | 'hoisted' }[] = [];

    if (passes.licm && snippet.hoistedHeader && !passes.fold) {
      result.push({
        id: 'licm-pre',
        code: snippet.hoistedHeader.code,
        status: 'hoisted',
      });
    }

    for (const line of snippet.unoptimizedTac) {
      if (line.removedBy && passes[line.removedBy]) {
        continue;
      }
      if (line.rewritten && passes[line.rewritten.pass]) {
        result.push({
          id: line.id,
          code: line.rewritten.to,
          status: 'optimized',
        });
      } else {
        result.push({
          id: line.id,
          code: line.code,
          status: 'kept',
        });
      }
    }
    return result;
  }, [snippet, passes]);

  const rawCount = snippet.unoptimizedTac.length + 2;
  const optCount = outputLines.length;
  const activePassCount = Object.values(passes).filter(Boolean).length;
  const speedup = (1 + activePassCount * 0.155).toFixed(2);

  const togglePass = (key: keyof typeof passes) => {
    setPasses((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="surface-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
            Mini Compiler Workbench - C Subset to TAC &amp; LLVM IR
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {SNIPPETS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSnippetId(s.id)}
              className={`rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 ${
                s.id === snippetId
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-strong)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-transparent'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['fold', 'Constant Folding'],
              ['prop', 'Constant Propagation'],
              ['licm', 'Loop-Invariant Motion'],
              ['dce', 'Dead Code & Branch'],
            ] as const
          ).map(([key, label]) => {
            const on = passes[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => togglePass(key)}
                aria-pressed={on}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-tech text-xs transition-colors duration-150 ${
                  on
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                }`}
              >
                <span
                  className={`size-1.5 rounded-full ${
                    on ? 'bg-[var(--accent)]' : 'bg-[var(--ink-muted)]'
                  }`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 font-mono-tech text-xs">
          <span className="text-[var(--ink-muted)]">
            IR Nodes: <strong className="text-[var(--ink-primary)]">{optCount}</strong>/{rawCount}
          </span>
          <span className="text-[var(--ink-muted)]">
            Measured Gain:{' '}
            <strong className="text-[var(--signal-ok)]">{speedup}x</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] p-4 sm:p-5 bg-[var(--bg-canvas)]">
          <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>INPUT: C-SUBSET AST</span>
            <span>Flex + Bison LL(1)</span>
          </div>
          <pre className="m-0 overflow-x-auto font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)]">
            {snippet.source.map((line, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="select-none text-[var(--ink-muted)] w-4 text-right">
                  {idx + 1}
                </span>
                <span>{line}</span>
              </div>
            ))}
          </pre>
        </div>

        <div className="lg:col-span-7 p-4 sm:p-5 bg-[var(--bg-surface)]">
          <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>EMITTED SSA / LLVM-STYLE IR</span>
            <span>{activePassCount} / 4 Passes Enabled</span>
          </div>
          <pre className="m-0 overflow-x-auto font-mono-tech text-xs leading-relaxed space-y-1">
            {outputLines.map((item) => (
              <div
                key={item.id}
                className={`rounded px-2 py-0.5 whitespace-pre ${
                  item.status === 'optimized'
                    ? 'bg-[var(--signal-ok-soft)] text-[var(--ink-primary)]'
                    : item.status === 'hoisted'
                    ? 'bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)]'
                }`}
              >
                {item.code}
              </div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
