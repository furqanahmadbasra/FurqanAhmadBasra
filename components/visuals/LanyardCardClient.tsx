'use client';

import dynamic from 'next/dynamic';

const LanyardCard = dynamic(
  () => import('@/components/ui/LanyardCard').then((m) => m.LanyardCard),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[460px] sm:h-[520px] flex items-center justify-center">
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
          Initializing 3D Lanyard Physics…
        </span>
      </div>
    ),
  }
);

export function LanyardCardClient() {
  return (
    <div className="relative w-full h-[460px] sm:h-[520px] select-none">
      {/* Subtle top-edge fade so the lanyard strap emerges seamlessly from darkness */}
      <div
        className="w-full h-full"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 8%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 8%, black 100%)',
        }}
      >
        <LanyardCard
          imageSrc="/portrait.webp"
          clipColor="#EF5514"
          cardColor="#0D0F15"
          stringColor="#12151E"
          gravity={40}
          cameraDistance={20}
          startPosition="right"
          lightingIntensity={58}
        />
      </div>

      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#07080B]/80 backdrop-blur-md">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1AABD] whitespace-nowrap">
          Drag &amp; Release ID Card · Physics Active
        </span>
      </div>
    </div>
  );
}
