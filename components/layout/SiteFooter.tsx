'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { openCommandMenu } from '@/components/layout/CommandMenu';

const directoryLinks = [
  { label: 'Home', href: '/' },
  { label: 'Engineering Story', href: '/about' },
  { label: 'Selected Work', href: '/work' },
  { label: '23-System Archive', href: '/projects' },
  { label: 'Interactive Lab', href: '/lab' },
  { label: 'Contact', href: '/contact' },
];

const externalLinks = [
  { label: 'GitHub / furqanahmadbasra', href: 'https://github.com/furqanahmadbasra' },
  {
    label: 'LinkedIn / furqan-ahmad-basra',
    href: 'https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/',
  },
  { label: 'Machine-Readable Profile (llms.txt)', href: '/llms.txt' },
];

export function SiteFooter() {
  const [copied, setCopied] = useState(false);
  const email = 'furqanacc5785@gmail.com';

  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="rule-top bg-[var(--bg-subtle)]">
      <div className="frame py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 rule-bottom">
          <div className="lg:col-span-6 space-y-5">
            <p className="rail-label m-0">Collaboration &amp; Engineering Roles</p>
            <h2 className="heading-chapter max-w-lg m-0">
              Need someone who can build both the model pipeline and the underlying systems?
            </h2>
            <p className="prose-body m-0">
              Open to Applied AI, Edge AI, Systems Software, and Full-Stack Engineering roles or select client architectures, remotely or in Islamabad.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/contact" className="btn-primary">
                <span>Start a conversation</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-secondary font-mono-tech text-xs"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-[var(--signal-ok)]" aria-hidden="true" />
                    <span>Copied {email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span>{email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-10">
            <div className="space-y-3">
              <span className="rail-label block">Routes</span>
              <nav aria-label="Footer directory" className="flex flex-col gap-2">
                {directoryLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="w-fit text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-3">
              <span className="rail-label block">Profiles &amp; Index</span>
              <div className="flex flex-col gap-2">
                {externalLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex w-fit items-center gap-1.5 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    {item.href.startsWith('http') && (
                      <ArrowUpRight className="size-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    )}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={openCommandMenu}
                  className="mt-2 w-fit font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-150"
                >
                  Press Ctrl+K to jump anywhere
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>Furqan Ahmad Basra - BS Computer Science, NUST Islamabad</span>
          <span>Built with Next.js, TypeScript, and executable proofs</span>
        </div>
      </div>
    </footer>
  );
}
