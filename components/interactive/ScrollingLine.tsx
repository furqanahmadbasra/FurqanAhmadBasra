'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export function ScrollingLine() {
  // Automatically tracks the vertical scroll progress of the entire window (0 to 1)
  const { scrollYProgress } = useScroll();

  // Create a spring-smoothed version of the scroll progress for premium physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  // Create offset progresses so they draw at slightly different stages
  const progress1 = smoothProgress;
  const progress2 = useTransform(smoothProgress, [0, 1], [0.02, 0.98]);
  const progress3 = useTransform(smoothProgress, [0, 1], [0, 0.95]);

  // Morph colors for each line independently as the user scrolls
  const color1 = useTransform(
    smoothProgress,
    [0, 0.35, 0.7, 1],
    ['#a1a1aa', '#ffffff', '#71717a', '#ffffff']
  );
  const color2 = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 1],
    ['#ffffff', '#525252', '#a1a1aa', '#ffffff']
  );
  const color3 = useTransform(
    smoothProgress,
    [0, 0.4, 0.8, 1],
    ['#71717a', '#ffffff', '#525252', '#a1a1aa']
  );

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 opacity-70">
      <svg 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none" 
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.25))' }}
      >
        {/* Line 1 (Left weaving path) */}
        <motion.path
          d="M 35,0 C 65,10 75,18 45,28 C 15,38 25,48 55,58 C 85,68 75,43 45,45 C 5,47 15,75 45,80 C 75,85 65,92 35,100"
          fill="none"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          style={{
            pathLength: progress1,
            stroke: color1,
          }}
        />
        {/* Line 2 (Center main weaving path) */}
        <motion.path
          d="M 50,0 C 80,12 80,22 50,32 C 20,42 20,52 50,62 C 100,72 100,47 50,47 C 0,47 0,82 50,87 C 80,92 80,97 50,100"
          fill="none"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
          style={{
            pathLength: progress2,
            stroke: color2,
          }}
        />
        {/* Line 3 (Right weaving path) */}
        <motion.path
          d="M 65,0 C 95,14 85,26 55,36 C 25,46 15,56 45,66 C 115,76 90,51 55,49 C -5,47 5,88 55,93 C 85,98 95,97 65,100"
          fill="none"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
          style={{
            pathLength: progress3,
            stroke: color3,
          }}
        />
      </svg>
    </div>
  );
}
