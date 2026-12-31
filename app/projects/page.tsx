'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import {
  categoryLabels,
  projects,
  type ProjectCategory,
} from '@/data/projects';

export default function ProjectsArchivePage() {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState<'all' | ProjectCategory>('all');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (domain !== 'all' && p.category !== domain) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.intent.toLowerCase().includes(q) ||
        p.year.includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, domain]);

  return (
    <div className="canvas-shell">
      <SiteNav />

      <main>
        <section className="hero-block rule-bottom">
          <div className="frame space-y-6">
            <div className="max-w-3xl space-y-3">
              <p className="rail-label m-0">Master Engineering Index</p>
              <h1 className="heading-hero m-0">
                Twenty-three builds across four years of systems and AI work.
              </h1>
              <p className="prose-lead m-0">
                Every entry opens a complete architectural specification covering problem context, pipeline stages, and technical tradeoffs.
              </p>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All (${projects.length})`],
                    ['ai-ml', 'Edge AI & RAG'],
                    ['systems', 'Compilers & C/C++'],
                    ['full-stack', 'Distributed & Web'],
                    ['security', 'Security'],
                    ['mobile', 'Mobile'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDomain(key)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                      domain === key
                        ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                        : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 w-full md:w-72">
                <Search className="size-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Filter archive ledger"
                  placeholder="Search title, year, or primitive..."
                  className="w-full bg-transparent text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="frame">
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-2 pb-3 font-mono-tech text-[11px] text-[var(--ink-muted)] border-b border-[var(--border-hairline)]">
              <span className="col-span-1">Year</span>
              <span className="col-span-3">System</span>
              <span className="col-span-5">Engineering Intent</span>
              <span className="col-span-2">Primary Stack</span>
              <span className="col-span-1 text-right">Spec</span>
            </div>

            {rows.length === 0 ? (
              <div className="py-12 text-center text-sm text-[var(--ink-muted)]">
                No archive entries matched &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="focus-ledger divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
                {rows.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    className="focus-row grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 py-4 px-2 items-baseline group"
                  >
                    <span className="md:col-span-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.year}
                    </span>

                    <div className="md:col-span-3 space-y-0.5">
                      <div className="text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
                        {item.title}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {categoryLabels[item.category]}
                      </div>
                    </div>

                    <p className="md:col-span-5 text-xs sm:text-[13.5px] text-[var(--ink-secondary)] leading-relaxed m-0">
                      {item.intent}
                    </p>

                    <span className="md:col-span-2 font-mono-tech text-[11px] text-[var(--ink-muted)] truncate">
                      {item.tech.slice(0, 3).join(' · ')}
                    </span>

                    <span className="hidden md:inline-flex md:col-span-1 justify-end text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors duration-150">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
