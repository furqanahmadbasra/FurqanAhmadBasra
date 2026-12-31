'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { openCommandMenu, toggleSiteTheme } from '@/components/layout/CommandMenu';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Story', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Archive', href: '/projects' },
  { label: 'Lab', href: '/lab' },
  { label: 'Contact', href: '/contact' },
];

export function SiteNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const isOpen = openPath === pathname;

  useEffect(() => {
    const readCurrent = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      setTheme(attr === 'light' ? 'light' : 'dark');
    };
    readCurrent();
    window.addEventListener('fab:theme-change', readCurrent);
    return () => window.removeEventListener('fab:theme-change', readCurrent);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/work') return pathname === '/work' || pathname.startsWith('/work/');
    return pathname === href;
  };

  const handleThemeToggle = () => {
    const next = toggleSiteTheme();
    setTheme(next);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[70] border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-md">
      <div className="frame flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Furqan Ahmad Basra Home"
          onClick={() => setOpenPath(null)}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-[var(--accent)] font-mono-tech text-[11px] font-semibold text-white transition-transform duration-150 group-hover:scale-[1.03]">
            FB
          </span>
          <span className="text-sm font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
            Furqan Ahmad Basra
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-150 rounded-md ${
                  active
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 -z-10 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-hairline)]"
                  />
                )}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Open quick jump menu (Ctrl+K or Command+K)"
            className="hidden sm:inline-flex items-center gap-2 h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors duration-150"
          >
            <Command className="size-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span>Jump</span>
            <kbd className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tech text-[10.5px] text-[var(--ink-muted)] border border-[var(--border-hairline)]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={theme === 'dark' ? 'Switch to Warm Paper light theme' : 'Switch to Warm Carbon dark theme'}
            title={theme === 'dark' ? 'Warm Paper mode' : 'Warm Carbon mode'}
            className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors duration-150"
          >
            {theme === 'dark' ? (
              <Sun className="size-3.5" aria-hidden="true" />
            ) : (
              <Moon className="size-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpenPath(isOpen ? null : pathname)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="md:hidden inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]"
          >
            {isOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpenPath(null)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="font-mono-tech text-[11px] text-[var(--accent)]">Active</span>
                    )}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setOpenPath(null);
                  openCommandMenu();
                }}
                className="mt-1 flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2.5 text-left text-xs font-mono-tech text-[var(--ink-secondary)]"
              >
                <span>Search all 23 systems &amp; labs</span>
                <span>Ctrl K</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
