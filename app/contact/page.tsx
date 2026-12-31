'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';

const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  topic: z.enum([
    'Engineering Role (Full-Time / Internship)',
    'Custom RAG / Edge AI / Automation Build',
    'Full-Stack Web & Systems Architecture',
    'Research or General Discussion',
  ]),
  message: z
    .string()
    .min(15, 'Share at least a short sentence on what you are building or hiring for.'),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const DIRECT_EMAIL = 'furqanacc5785@gmail.com';

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      topic: 'Engineering Role (Full-Time / Internship)',
    },
  });

  const onCopyEmail = () => {
    navigator.clipboard?.writeText(DIRECT_EMAIL);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const onSubmit = (values: InquiryFormValues) => {
    const formatted = [
      `From: ${values.name} <${values.email}>`,
      `Topic: ${values.topic}`,
      '',
      values.message,
    ].join('\n');

    setPreparedBrief(formatted);

    const subject = encodeURIComponent(`${values.topic} - ${values.name}`);
    const body = encodeURIComponent(formatted);
    window.open(`mailto:${DIRECT_EMAIL}?subject=${subject}&body=${body}`, '_self');
  };

  const onCopyBrief = () => {
    if (!preparedBrief) return;
    navigator.clipboard?.writeText(preparedBrief);
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1800);
  };

  return (
    <div className="canvas-shell">
      <SiteNav />

      <main>
        <section className="hero-block rule-bottom">
          <div className="frame space-y-3">
            <p className="rail-label m-0">Direct Channel &amp; Inquiry Desk</p>
            <h1 className="heading-hero max-w-3xl m-0">
              Let’s talk about applied AI, systems roles, or technical builds.
            </h1>
            <p className="prose-lead m-0">
              Available for Applied AI, Edge AI, Systems Software, and Full-Stack Engineering opportunities as well as focused client engagements (Islamabad &amp; Remote).
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact & Engagement Scope */}
            <div className="lg:col-span-5 space-y-8">
              <div className="surface-panel p-6 space-y-4">
                <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  FASTEST RESPONSE (EMAIL)
                </div>
                <div className="text-base sm:text-lg font-medium text-[var(--ink-primary)] break-all">
                  {DIRECT_EMAIL}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="btn-primary text-xs h-9"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="size-3.5" aria-hidden="true" />
                        <span>Copied address</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${DIRECT_EMAIL}`}
                    className="btn-secondary text-xs h-9"
                  >
                    <span>Open mail app</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="heading-title m-0">Verified profiles</h2>
                <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  <a
                    href="https://github.com/furqanahmadbasra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 flex items-center justify-between text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors duration-150"
                  >
                    <span>GitHub</span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs">
                      github.com/furqanahmadbasra
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/furqan-ahmad-basra-1812b62a2/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 flex items-center justify-between text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors duration-150"
                  >
                    <span>LinkedIn</span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs">
                      furqan-ahmad-basra
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <h2 className="heading-title m-0">Where I add the most leverage</h2>
                <ul className="m-0 pl-4 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  <li>
                    Offline Edge AI, distilled Small Language Models, and low-latency local inference.
                  </li>
                  <li>
                    Retrieval-Augmented Generation (RAG) with intent gating, deduplication, and passage citations.
                  </li>
                  <li>
                    Full-stack TypeScript / Next.js / FastAPI applications, n8n automations, and real-time sync.
                  </li>
                  <li>
                    Performance-critical C/C++ indexing, data pipelines, and compiler/tooling internals.
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Accessible Structured Brief Composer */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="surface-panel p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <h2 className="heading-title m-0">Compose a structured inquiry</h2>
                  <p className="text-xs text-[var(--ink-muted)] m-0">
                    Opens pre-filled in your mail client and generates a one-click copyable brief so nothing is ever lost.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--ink-primary)]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      {...register('name')}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-[var(--accent)] m-0">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--ink-primary)]"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-[var(--accent)] m-0">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[var(--ink-primary)]"
                  >
                    What are we discussing?
                  </label>
                  <select
                    id="contact-topic"
                    {...register('topic')}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] focus:border-[var(--accent)] focus:outline-none"
                  >
                    <option value="Engineering Role (Full-Time / Internship)">
                      Engineering Role (Full-Time / Internship)
                    </option>
                    <option value="Custom RAG / Edge AI / Automation Build">
                      Custom RAG / Edge AI / Automation Build
                    </option>
                    <option value="Full-Stack Web & Systems Architecture">
                      Full-Stack Web &amp; Systems Architecture
                    </option>
                    <option value="Research or General Discussion">
                      Research or General Discussion
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[var(--ink-primary)]"
                  >
                    Context, timeline, or role details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    {...register('message')}
                    placeholder="Share a quick summary of the team, system constraints, or problem you want solved..."
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-[var(--accent)] m-0">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary">
                  <Send className="size-3.5" aria-hidden="true" />
                  <span>Prepare &amp; launch email</span>
                </button>

                {preparedBrief && (
                  <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs text-[var(--signal-ok)]">
                        Brief ready - copy fallback if no mail client opened:
                      </span>
                      <button
                        type="button"
                        onClick={onCopyBrief}
                        className="btn-secondary h-7 px-2.5 text-xs font-mono-tech"
                      >
                        {copiedBrief ? 'Copied brief' : 'Copy text'}
                      </button>
                    </div>
                    <pre className="m-0 whitespace-pre-wrap font-mono-tech text-xs text-[var(--ink-secondary)]">
                      {preparedBrief}
                    </pre>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
