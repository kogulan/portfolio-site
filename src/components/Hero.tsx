import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { TerminalCard } from './TerminalCard';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero-backdrop relative overflow-hidden border-b border-slate-400/10"
    >
      <div className="hero-grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="animate-rise lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-300">
              <span className="inline-flex items-start gap-2">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{SITE_CONFIG.availability}</span>
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-slate-50 sm:text-5xl lg:text-[3.5rem]"
            >
              {SITE_CONFIG.name}
            </h1>
            <p className="mt-3 font-display text-xl font-medium tracking-[-0.02em] text-emerald-300 sm:text-2xl">
              {SITE_CONFIG.role}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_CONFIG.headline} {SITE_CONFIG.intro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {SITE_CONFIG.location} · {SITE_CONFIG.timezone}
              </span>
              <span className="text-slate-600" aria-hidden="true">
                /
              </span>
              <span>{SITE_CONFIG.handle}</span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-accent-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                id="hero-cta-contact"
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-400/25 bg-obsidian-900/90 px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-slate-300/45 hover:bg-obsidian-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-slate-400/15 pt-7 sm:grid-cols-3">
              {SITE_CONFIG.heroHighlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-200">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise lg:col-span-5" style={{ animationDelay: '90ms' }}>
            <TerminalCard />
          </div>
        </div>
      </div>
    </section>
  );
}
