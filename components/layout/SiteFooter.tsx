'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const routes = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Filter', href: '/work' },
  { label: 'Lab', href: '/lab' },
  { label: 'Contact', href: '/contact' },
];

const channels = [
  { label: 'furqanacc5785@gmail.com', href: 'mailto:furqanacc5785@gmail.com' },
  { label: 'GitHub · furqanahmadbasra', href: 'https://github.com/furqanahmadbasra' },
  { label: 'LinkedIn · Furqan Ahmad Basra', href: 'https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/' },
];

export function SiteFooter() {
  return (
    <footer className="band-dom-deep rule-top relative z-10 overflow-hidden">
      <div className="frame pt-20 pb-12 sm:pt-24 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 rule-bottom items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03]">
              <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                Available for Engineering Roles &amp; Systems Work
              </span>
            </div>

            <div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 display-lg text-[clamp(1.85rem,3.6vw,3.1rem)] hover:text-[#EF5514] transition-colors"
              >
                <span>Build with precision</span>
                <ArrowUpRight
                  className="size-7 sm:size-8 text-[#EF5514] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed max-w-[46ch] m-0">
              Applied AI, quantized edge inference, low-latency retrieval engines, distributed CRDT interfaces, and custom compiler toolchains.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-8 lg:pl-12">
            <div className="space-y-4">
              <span className="micro-index block">Directory</span>
              <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
                {routes.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="font-display text-sm font-medium text-[#A1AABD] hover:text-white transition-colors w-fit"
                  >
                    {r.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              <span className="micro-index block">Direct Channels</span>
              <div className="flex flex-col gap-2.5">
                {channels.map((c) => (
                  <a
                    key={c.href}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="font-mono text-xs text-[#A1AABD] hover:text-white transition-colors w-fit break-all"
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-sm bg-[#EF5514]" aria-hidden="true" />
            <span className="size-2.5 rounded-sm bg-[#120094]" aria-hidden="true" />
            <span className="size-2.5 rounded-sm bg-white" aria-hidden="true" />
            <span className="font-display font-bold text-xs tracking-wider uppercase text-white ml-1">
              Furqan Ahmad Basra
            </span>
          </div>
          <p className="micro-index m-0">
            NUST · Islamabad · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
