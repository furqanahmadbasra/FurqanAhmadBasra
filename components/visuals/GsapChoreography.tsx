'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EthosStatement {
  num: string;
  headline: string;
  note: string;
}

const ETHOS_STATEMENTS: EthosStatement[] = [
  {
    num: '01',
    headline: 'Clarity over noise.',
    note: 'Stripping framework bloat down to deterministic memory paths and inspectable execution.',
  },
  {
    num: '02',
    headline: 'Depth disguised as calm.',
    note: 'Multi-pass compiler lowering, ternary kernels, and causal CRDT merges behind composed interfaces.',
  },
  {
    num: '03',
    headline: 'Machines that serve intent.',
    note: 'Quantized edge inference and neural retrieval engineered for strict real-world latency budgets.',
  },
];

function EthosRow({ item }: { item: EthosStatement }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 88%', 'center 52%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.22, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [14, 0]);

  return (
    <motion.div
      ref={rowRef}
      style={{ opacity, y }}
      className="py-8 sm:py-11 first:pt-0 last:pb-0 flex items-start gap-5 sm:gap-8"
    >
      <span className="font-mono text-xs font-semibold text-[#EF5514] pt-2.5 sm:pt-4 shrink-0">
        {item.num}
      </span>
      <div className="space-y-3">
        <h3 className="font-syne font-extrabold text-[clamp(2rem,4.6vw,4.15rem)] leading-[0.98] tracking-[-0.04em] text-white m-0">
          {item.headline}
        </h3>
        <p className="text-sm sm:text-base text-[#A1AABD] max-w-[54ch] leading-relaxed m-0">
          {item.note}
        </p>
      </div>
    </motion.div>
  );
}

export function EthosTypographySection() {
  return (
    <section className="py-20 sm:py-28 rule-top rule-bottom">
      <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
          <span className="micro-accent block">Ethos</span>
          <p className="font-editorial text-[clamp(1.65rem,2.7vw,2.35rem)] text-white/95 m-0">
            A bias toward substance that reveals itself slowly.
          </p>
          <p className="text-sm text-[#A1AABD] leading-relaxed max-w-[36ch] m-0">
            Expressive display typography paired with strict systems rigor beneath the surface.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-white/10">
          {ETHOS_STATEMENTS.map((item) => (
            <EthosRow key={item.num} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
