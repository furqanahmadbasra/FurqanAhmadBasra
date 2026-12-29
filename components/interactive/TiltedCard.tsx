"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

function subscribeToCompactLayout(onChange: () => void) {
  const query = window.matchMedia(
    "(max-width: 768px), (prefers-reduced-motion: reduce)",
  );
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function isCompactLayout() {
  return window.matchMedia(
    "(max-width: 768px), (prefers-reduced-motion: reduce)",
  ).matches;
}
export function TiltedCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useSyncExternalStore(
    subscribeToCompactLayout,
    isCompactLayout,
    () => true,
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useMotionTemplate`calc(${mouseYSpring} * -15deg)`;
  const rotateY = useMotionTemplate`calc(${mouseXSpring} * 15deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // On mobile, render a simple non-tilt wrapper to prevent skewing issues
  if (isMobile) {
    return (
      <div className={className}>
        <div className="h-full w-full bg-[var(--surface)] rounded-[inherit]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={className}
    >
      <div
        style={{ transform: "translateZ(20px)" }}
        className="h-full w-full bg-[var(--surface)] rounded-[inherit]"
      >
        {children}
      </div>
    </motion.div>
  );
}
