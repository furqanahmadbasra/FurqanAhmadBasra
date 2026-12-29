'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { MiniIsoCube } from '@/components/visuals/KineticBoxes';

const channels = [
  { label: 'Primary Email', value: 'furqanacc5785@gmail.com', href: 'mailto:furqanacc5785@gmail.com' },
  { label: 'Phone', value: '+92 334 6525807', href: 'tel:+923346525807' },
  { label: 'GitHub', value: 'github.com/furqanahmadbasra', href: 'https://github.com/furqanahmadbasra' },
  { label: 'LinkedIn', value: 'linkedin.com/in/furqan-ahmad-basra', href: 'https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/' },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [sentNotice, setSentNotice] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('furqanacc5785@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:furqanacc5785@gmail.com';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !note.trim()) {
      setSentNotice('Please fill in your name, email address, and project or role details.');
      return;
    }
    const subject = encodeURIComponent(`Engineering Inquiry — ${name.trim()}`);
    const body = encodeURIComponent(`${note.trim()}\n\nReply-To: ${email.trim()}`);
    setSentNotice('Opening your email client with the formatted message.');
    window.location.href = `mailto:furqanacc5785@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="canvas-shell band-dom">
      <SiteNav />

      {/* =====================================================================
          01. FAST HIGH-CONTRAST CONTACT HERO
          ===================================================================== */}
      <section className="relative pt-32 pb-16 sm:pt-38 sm:pb-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 78% 28%, rgba(18, 0, 148, 0.32), transparent 70%)',
          }}
        />

        <div className="frame relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2.5">
            <MiniIsoCube />
            <span className="micro-accent">Contact · Islamabad &amp; Global Remote</span>
          </div>

          <h1 className="display-giant text-[clamp(2.4rem,5.6vw,4.6rem)] m-0 max-w-4xl">
            Open for engineering roles, applied AI &amp;{' '}
            <span className="text-[#EF5514]">system builds</span>.
          </h1>

          <p className="text-base sm:text-lg text-[#A1AABD] max-w-[54ch] m-0">
            Available for Applied AI, Software Engineering, and Full-Stack opportunities, as well as custom RAG, n8n workflow automation, and web engagements.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button type="button" onClick={handleCopy} className="btn-vermilion">
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? 'Copied furqanacc5785@gmail.com' : 'Copy Email'}</span>
            </button>
            <a href="#inquiry-form" className="btn-cobalt">
              Send a Message
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. DIRECT CHANNELS
          ===================================================================== */}
      <section className="band-sec py-16 sm:py-22">
        <div className="frame">
          <span className="micro-accent block mb-6">Direct Channels</span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.href.startsWith('http') ? '_blank' : undefined}
                rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group rounded-2xl border border-white/12 bg-[#07080B]/80 p-5 flex items-center justify-between gap-4 hover:border-[#EF5514]/60 transition-colors"
              >
                <div className="min-w-0">
                  <span className="micro-index block mb-1">{ch.label}</span>
                  <span className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#EF5514] transition-colors block truncate">
                    {ch.value}
                  </span>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-[#EF5514] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. CLEAN INQUIRY FORM
          ===================================================================== */}
      <section id="inquiry-form" className="band-dom py-18 sm:py-24 scroll-mt-24">
        <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="micro-accent block">Direct Inquiry</span>
            <h2 className="display-lg text-2xl sm:text-3xl m-0">
              Share role context or architectural scope.
            </h2>
            <p className="text-sm sm:text-base text-[#A1AABD] leading-relaxed m-0">
              Messages launch directly in your email client addressed to my primary inbox with zero intermediary tracking.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 panel-obsidian rounded-2xl p-6 sm:p-8 space-y-5"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="c-name" className="micro-index text-white/80 block">
                  Name / Team
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
                  className="editorial-input"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="c-email" className="micro-index text-white/80 block">
                  Reply-To Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="editorial-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="c-note" className="micro-index text-white/80 block">
                Project or Role Details
              </label>
              <textarea
                id="c-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Outline the engineering problem, system requirements, or role..."
                className="editorial-textarea resize-none"
              />
            </div>

            {sentNotice && (
              <p role="status" className="font-mono text-xs text-[#EF5514] m-0">
                {sentNotice}
              </p>
            )}

            <button type="submit" className="btn-vermilion">
              Send Message <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
