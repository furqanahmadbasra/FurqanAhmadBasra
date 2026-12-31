'use client';

import dynamic from 'next/dynamic';

const RubiksCubeLazy = dynamic(
  () => import('@/components/visuals/RubiksCube3D').then((m) => m.RubiksCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] sm:h-[420px] flex items-center justify-center">
        <div className="size-20 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] animate-pulse" />
      </div>
    ),
  }
);

export function RubiksCubeClient({ compact = false }: { compact?: boolean }) {
  return <RubiksCubeLazy compact={compact} />;
}
