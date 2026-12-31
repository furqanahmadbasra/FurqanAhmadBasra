'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FolderGit2,
  Search,
  SunMoon,
  Terminal,
} from 'lucide-react';
import { categoryLabels, projects } from '@/data/projects';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Interactive Labs' | 'Systems Archive' | 'Quick Actions';
  title: string;
  subtitle: string;
  keywords: string;
  onSelect: () => void;
  external?: boolean;
  copiedState?: boolean;
}

export function openCommandMenu() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('fab:open-command-menu'));
  }
}

export function toggleSiteTheme(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'dark';
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('fab-theme', next);
  } catch {
    // ignore storage restriction
  }
  window.dispatchEvent(new CustomEvent('fab:theme-change', { detail: next }));
  return next;
}

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        closeMenu();
      }
    };
    const onCustomOpen = () => {
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('fab:open-command-menu', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('fab:open-command-menu', onCustomOpen);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
  }, [open]);

  const navigate = useCallback(
    (href: string) => {
      closeMenu();
      router.push(href);
    },
    [closeMenu, router]
  );

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'Navigation',
        title: 'Home',
        subtitle: 'Engineering thesis, interactive proofs, and flagship systems',
        keywords: 'home index overview',
        onSelect: () => navigate('/'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        title: 'Story & Biography',
        subtitle: 'NUST Computer Science trajectory, internships, and principles',
        keywords: 'about story bio resume education nust nstp',
        onSelect: () => navigate('/about'),
      },
      {
        id: 'nav-work',
        group: 'Navigation',
        title: 'Selected Work & Domain Filter',
        subtitle: 'Case studies filtered across Edge AI, Compilers, CRDTs, and Security',
        keywords: 'work filter case studies featured',
        onSelect: () => navigate('/work'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        title: 'Complete 23-System Archive',
        subtitle: 'Full chronological ledger of shipped software and research builds',
        keywords: 'projects archive index ledger table',
        onSelect: () => navigate('/projects'),
      },
      {
        id: 'nav-lab',
        group: 'Navigation',
        title: 'Interactive Systems Lab',
        subtitle: 'Run Compiler IR passes, C++ hash barrels, CRDT merges, ECC & 3D Cube',
        keywords: 'lab craft interactive simulator playground rubiks',
        onSelect: () => navigate('/lab'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: 'Contact & Inquiry Desk',
        subtitle: 'Direct email, role availability, and structured project brief',
        keywords: 'contact hire email message collaboration',
        onSelect: () => navigate('/contact'),
      },
    ];

    const labItems: CommandItem[] = [
      {
        id: 'lab-compiler',
        group: 'Interactive Labs',
        title: 'Run C-to-TAC & LLVM IR Pass Optimizer',
        subtitle: 'Toggle Constant Folding, LICM, and Dead Code Elimination live',
        keywords: 'compiler llvm ir tac flex bison optimizer',
        onSelect: () => navigate('/lab#compiler-workbench'),
      },
      {
        id: 'lab-search',
        group: 'Interactive Labs',
        title: 'Inspect 64-Barrel Zero-STL C++ Hash Router',
        subtitle: 'Trace FNV-1a barrel sharding and inverted posting-list intersections',
        keywords: 'axion search engine c++ zero stl hash barrel',
        onSelect: () => navigate('/lab#barrel-workbench'),
      },
      {
        id: 'lab-crdt',
        group: 'Interactive Labs',
        title: 'Simulate Lamport Clock & LWW CRDT Partition',
        subtitle: 'Test concurrent offline edits and deterministic state convergence',
        keywords: 'crdt lamport distributed dreamhome sync websocket',
        onSelect: () => navigate('/lab#crdt-workbench'),
      },
      {
        id: 'lab-ecc',
        group: 'Interactive Labs',
        title: 'Inject Bit Flips in Hamming SEC-DED Memory Word',
        subtitle: 'Compute parity syndromes and trigger OS patrol scrubbing',
        keywords: 'ecc hamming memory bit flip os kernel',
        onSelect: () => navigate('/lab#ecc-workbench'),
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? 'Copied furqanacc5785@gmail.com' : 'Copy Email Address',
        subtitle: 'furqanacc5785@gmail.com',
        keywords: 'copy email address mail',
        copiedState: copiedEmail,
        onSelect: () => {
          navigator.clipboard?.writeText('furqanacc5785@gmail.com');
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            closeMenu();
          }, 650);
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        title: 'Switch Theme (Warm Carbon / Warm Paper)',
        subtitle: 'Toggle between dark carbon and light editorial paper',
        keywords: 'theme dark light mode toggle color',
        onSelect: () => {
          toggleSiteTheme();
          closeMenu();
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/furqanahmadbasra',
        keywords: 'github code repositories profile',
        external: true,
        onSelect: () => {
          window.open('https://github.com/furqanahmadbasra', '_blank', 'noopener,noreferrer');
          closeMenu();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/furqan-ahmad-basra-1812b62a2',
        keywords: 'linkedin network profile connect',
        external: true,
        onSelect: () => {
          window.open(
            'https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/',
            '_blank',
            'noopener,noreferrer'
          );
          closeMenu();
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Systems Archive',
      title: p.title,
      subtitle: `${categoryLabels[p.category]} - ${p.intent}`,
      keywords: `${p.title} ${p.slug} ${p.tech.join(' ')} ${p.intent}`,
      onSelect: () => navigate(`/work/${p.slug}`),
    }));

    return [...navItems, ...labItems, ...actionItems, ...projectItems];
  }, [navigate, closeMenu, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items.filter(
        (item) =>
          item.group !== 'Systems Archive' ||
          ['proj-ternary-diagnostic', 'proj-clutch-ai', 'proj-search-engine', 'proj-compiler', 'proj-dreamhome', 'proj-flowra'].includes(
            item.id
          )
      );
    }
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[safeActiveIndex]) {
      e.preventDefault();
      filtered[safeActiveIndex].onSelect();
    }
  };

  const groups: CommandItem['group'][] = [
    'Navigation',
    'Interactive Labs',
    'Quick Actions',
    'Systems Archive',
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command jumper"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={closeMenu}
            className="fixed inset-0 bg-black/60 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-[620px] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-modal)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
              <Search className="size-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to any page, interactive simulator, or 23 engineering builds..."
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--ink-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--ink-muted)]">
                  No matching systems or commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter((item) => item.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {groupName}
                      </div>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIndex = filtered.findIndex((f) => f.id === item.id);
                          const isSelected = flatIndex === safeActiveIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={item.onSelect}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-100 ${
                                isSelected
                                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]">
                                  {item.copiedState ? (
                                    <Check className="size-3.5 text-[var(--signal-ok)]" />
                                  ) : item.group === 'Interactive Labs' ? (
                                    <Cpu className="size-3.5 text-[var(--accent)]" />
                                  ) : item.group === 'Systems Archive' ? (
                                    <FolderGit2 className="size-3.5" />
                                  ) : item.id === 'act-theme' ? (
                                    <SunMoon className="size-3.5" />
                                  ) : item.id === 'act-copy-email' ? (
                                    <Copy className="size-3.5" />
                                  ) : (
                                    <Terminal className="size-3.5" />
                                  )}
                                </span>
                                <div className="min-w-0">
                                  <div className="truncate text-[13.5px] font-medium text-[var(--ink-primary)]">
                                    {item.title}
                                  </div>
                                  <div className="truncate text-xs text-[var(--ink-muted)]">
                                    {item.subtitle}
                                  </div>
                                </div>
                              </div>

                              {item.external ? (
                                <ExternalLink className="size-3.5 shrink-0 text-[var(--ink-muted)]" />
                              ) : (
                                <ArrowRight
                                  className={`size-3.5 shrink-0 transition-transform duration-150 ${
                                    isSelected
                                      ? 'translate-x-0.5 text-[var(--accent)]'
                                      : 'text-[var(--ink-muted)]'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              <span>Furqan Ahmad Basra - Systems &amp; Applied AI</span>
              <span className="hidden sm:inline">Arrows to navigate · Enter to open</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
