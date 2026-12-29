'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(mx, { damping: 36, stiffness: 360, mass: 0.35 });
  const ry = useSpring(my, { damping: 36, stiffness: 360, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, select, [role="button"]')) setHovered(true);
    };
    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, select, [role="button"]')) setHovered(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, [mx, my]);

  if (!visible) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9995] hidden md:block">
      <motion.div
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovered ? 36 : 18,
          height: hovered ? 36 : 18,
          borderColor: hovered ? '#EF5514' : 'rgba(255, 255, 255, 0.32)',
          backgroundColor: hovered ? 'rgba(239, 85, 20, 0.1)' : 'rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="absolute rounded-full border border-solid"
      />
      <motion.div
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale: hovered ? 1.3 : 1,
          backgroundColor: hovered ? '#EF5514' : '#FFFFFF',
        }}
        className="absolute size-1.5 rounded-full"
      />
    </div>
  );
}
