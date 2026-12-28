import { ArrowRight, Code2, Server, Workflow } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const FOCUS_ICONS = [Workflow, Server, Code2] as const;

export function FocusAreas() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="border-b border-slate-400/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">03 / Capabilities</p>
            <h2
              id="focus-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-4xl"
            >
              Core focus areas
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Where I contribute most directly on engineering, platform, and automation teams.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-slate-400/15 bg-slate-400/15 md:grid-cols-3">
          {SITE_CONFIG.focusAreas.map((area, idx) => {
            const Icon = FOCUS_ICONS[idx] ?? Workflow;
            return (
              <div key={area.index} className="flex flex-col justify-between bg-obsidian-900/95 p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-500">{area.index}</span>
                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-slate-100">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{area.description}</p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-400/10 pt-5 font-mono text-xs text-slate-300">
                  {area.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-400/15 bg-obsidian-900/70 px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm text-slate-200">
              <span className="font-medium text-slate-50">Availability:</span> {SITE_CONFIG.availability}
            </p>
          </div>
          <a
            id="availability-cta"
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
          >
            <span>Start a conversation</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
