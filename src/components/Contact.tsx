import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, Twitter } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="surface-card overflow-hidden rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">04 / Contact</p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-4xl"
              >
                Let&apos;s talk about your next engineering role
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                I am open to full-time and remote Software &amp; Automation Engineering opportunities. Feel free to reach
                out about roles, infrastructure projects, or open-source collaborations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  id="contact-mailto"
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-900"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  id="contact-copy-email"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-obsidian-950/75 px-4 py-3 font-mono text-sm text-slate-100 transition-colors hover:border-accent/45 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>{SITE_CONFIG.email}</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${SITE_CONFIG.email} to clipboard` : ''}
              </span>

              {SITE_CONFIG.emailIsPlaceholder && (
                <p className="mt-3 font-mono text-[11px] text-slate-500">
                  Placeholder address — update <span className="text-slate-400">SITE_CONFIG.email</span> in{' '}
                  <span className="text-slate-400">src/data/portfolio.ts</span>.
                </p>
              )}
            </div>

            <div className="space-y-3 lg:col-span-5">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Twitter;
                return (
                  <a
                    key={social.id}
                    id={`contact-social-${social.id}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-400/15 bg-obsidian-950/75 px-5 py-4 transition-colors hover:border-accent/40 hover:bg-obsidian-850"
                  >
                    <div className="flex items-center gap-3.5">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <div>
                        <div className="text-sm font-medium text-slate-100">{social.label}</div>
                        <div className="font-mono text-xs text-slate-400">{social.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                );
              })}

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-400/15 bg-obsidian-950/55 px-5 py-4">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <div>
                  <div className="text-sm font-medium text-slate-200">{SITE_CONFIG.location}</div>
                  <div className="font-mono text-xs text-slate-400">{SITE_CONFIG.timezone} · Remote Ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
