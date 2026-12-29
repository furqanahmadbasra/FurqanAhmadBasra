'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Filter', href: '/work' },
  { label: 'Lab', href: '/lab' },
  { label: 'Contact', href: '/contact' },
];

export function SiteNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/work') return pathname === '/work' || pathname.startsWith('/work/');
    return pathname === href;
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-[70] flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-[820px] rounded-[24px] border border-white/12 bg-[#07080B]/88 backdrop-blur-xl shadow-[0_14px_40px_-14px_rgba(0,0,0,0.85)] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2">
          <Link
            href="/"
            aria-label="Furqan Ahmad Basra Home"
            className="flex items-center gap-2.5 group pr-2"
            onClick={() => setOpenPath(null)}
          >
            <span className="size-8 rounded-lg bg-[#EF5514] text-white font-display font-bold text-xs flex items-center justify-center transition-transform duration-200 group-hover:rotate-6">
              FB
            </span>
            <span className="hidden sm:block font-display text-sm font-semibold tracking-tight text-white">
              Furqan Basra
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
                  className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-display font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[#120094] text-white font-semibold'
                      : 'text-[#A1AABD] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-[#EF5514]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white text-[#07080B] font-display text-xs font-bold hover:bg-[#EF5514] hover:text-white transition-colors"
          >
            Get in Touch
          </Link>

          <button
            type="button"
            onClick={() => setOpenPath(isOpen ? null : pathname)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="md:hidden size-9 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="md:hidden border-t border-white/10 px-3 pb-3.5 pt-2 flex flex-col gap-1"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpenPath(null)}
                    className={`px-4 py-2.5 rounded-xl font-display text-sm font-semibold flex items-center justify-between ${
                      active ? 'bg-[#120094] text-white' : 'text-[#A1AABD] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="size-2 rounded-full bg-[#EF5514]" aria-hidden="true" />}
                  </Link>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
