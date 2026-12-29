'use client';

import dynamic from 'next/dynamic';

const RubiksCubeLazy = dynamic(
  () => import('@/components/visuals/RubiksCube3D').then((m) => m.RubiksCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] sm:h-[430px] lg:h-[470px] flex items-center justify-center">
        <div className="size-24 rounded-2xl border border-white/10 bg-[#120094]/25 animate-pulse" />
      </div>
    ),
  }
);

export function RubiksCubeClient({ compact = false }: { compact?: boolean }) {
  return <RubiksCubeLazy compact={compact} />;
}
