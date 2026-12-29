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

export function SiteFooter() {
  return (
    <footer className="band-dom-deep rule-top relative z-10 overflow-hidden">
      <div className="frame pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 rule-bottom items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="micro-accent block">Collaborate</span>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 display-lg text-[clamp(2rem,4.4vw,3.8rem)] hover:text-[#EF5514] transition-colors"
            >
              <span>Build with precision</span>
              <ArrowUpRight
                className="size-8 sm:size-10 text-[#EF5514] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0"
                aria-hidden="true"
              />
            </Link>
            <p className="text-sm text-[#A1AABD] max-w-[48ch] m-0">
              Applied AI, low-latency retrieval engines, distributed interfaces, and custom automation architectures.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <nav aria-label="Footer navigation" className="flex flex-wrap lg:justify-end gap-x-6 gap-y-2.5">
              {routes.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="font-display text-sm font-medium text-[#A1AABD] hover:text-white transition-colors"
                >
                  {r.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-wrap lg:justify-end gap-5 font-mono text-xs text-[#697388]">
              <a href="mailto:furqanacc5785@gmail.com" className="hover:text-white transition-colors">
                furqanacc5785@gmail.com
              </a>
              <a
                href="https://github.com/furqanahmadbasra"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-sm bg-[#EF5514]" aria-hidden="true" />
            <span className="size-2.5 rounded-sm bg-[#120094]" aria-hidden="true" />
            <span className="size-2.5 rounded-sm bg-white" aria-hidden="true" />
            <span className="font-display font-bold text-sm tracking-tight text-white ml-1">
              FURQAN AHMAD BASRA
            </span>
          </div>
          <p className="micro-index m-0">
            Islamabad · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
