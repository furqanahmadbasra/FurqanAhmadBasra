'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

/* Cohesive monochromatic shades of green — slower, deliberate curtain wipe,
   triggered ONLY on client-side route transitions (never blocking initial site load). */
const GREEN_CURTAIN_SHADES = [
  '#052e16',
  '#064e3b',
  '#065f46',
  '#047857',
  '#059669',
];

let lastVisitedPath: string | null = null;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showCurtain] = useState<boolean>(() => {
    if (lastVisitedPath === null) {
      return false;
    }
    return lastVisitedPath !== pathname;
  });
  const [curtainDone, setCurtainDone] = useState<boolean>(() => !showCurtain);

  useEffect(() => {
    lastVisitedPath = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="w-full min-h-[100dvh] relative">
      {/* Never wrap children in CSS transform so fixed/sticky layers never break */}
      <motion.div
        initial={showCurtain ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: showCurtain ? 0.28 : 0, ease: 'easeOut' }}
      >
        {children}
      </motion.div>

      {showCurtain && !curtainDone && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[9990] flex w-full h-[100dvh]"
        >
          {GREEN_CURTAIN_SHADES.map((bg, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{
                duration: 0.92,
                delay: i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={
                i === GREEN_CURTAIN_SHADES.length - 1
                  ? () => setCurtainDone(true)
                  : undefined
              }
              style={{
                backgroundColor: bg,
                transformOrigin: 'top',
                willChange: 'transform',
              }}
              className="flex-1 h-full border-r border-emerald-300/10 last:border-r-0"
            />
          ))}
        </div>
      )}
    </div>
  );
}
