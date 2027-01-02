import { categoryLabels, type Project } from '@/data/projects';

interface ProjectVisualProps {
  project: Project;
  size?: 'compact' | 'featured' | 'detail';
  className?: string;
}

export function ProjectVisual({
  project,
  size = 'featured',
  className = '',
}: ProjectVisualProps) {
  const steps = project.architecture.slice(0, size === 'compact' ? 4 : 5);

  if (steps.length === 0) {
    return (
      <div className={`surface-panel space-y-3 p-5 sm:p-6 ${className}`}>
        <p className="rail-label m-0">Research focus</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((topic) => <span className="tech-chip" key={topic}>{topic}</span>)}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`surface-panel overflow-hidden bg-[var(--bg-surface)] ${className}`}
      aria-label={`${project.title} system topology schematic`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="size-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
          <span className="truncate font-mono-tech text-[11px] text-[var(--ink-secondary)]">
            {categoryLabels[project.category]}
          </span>
        </div>
        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] shrink-0">
          {project.year} · {steps.length}-Stage Pipeline
        </span>
      </div>

      <div className={size === 'compact' ? 'p-3.5 space-y-2' : 'p-4 sm:p-5 space-y-2.5'}>
        {steps.map((stage, idx) => {
          const isTerminal = idx === steps.length - 1;
          return (
            <div key={stage} className="relative">
              <div
                className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 ${
                  isTerminal
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono-tech text-[11px] shrink-0 ${
                      isTerminal ? 'text-[var(--accent)] font-semibold' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate text-xs sm:text-[13px] font-medium text-[var(--ink-primary)]">
                    {stage}
                  </span>
                </div>
                <span className="hidden sm:inline font-mono-tech text-[10.5px] text-[var(--ink-muted)] shrink-0">
                  {project.tech[idx % project.tech.length]}
                </span>
              </div>
            </div>
          );
        })}

        {size !== 'compact' && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>Stack: {project.tech.slice(0, 4).join(' · ')}</span>
            <span className="text-[var(--signal-ok)]">Deterministic Pipeline</span>
          </div>
        )}
      </div>
    </div>
  );
}
