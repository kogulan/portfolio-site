import { SITE_CONFIG } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-400/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">02 / About &amp; Stack</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-4xl"
          >
            Built for maintainability, not hype
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {SITE_CONFIG.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-5 border-t border-slate-400/15 pt-7 sm:grid-cols-2">
              {SITE_CONFIG.principles.map((principle) => (
                <div key={principle.title}>
                  <h3 className="text-sm font-semibold text-slate-100">{principle.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{principle.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="surface-card divide-y divide-slate-400/15 overflow-hidden rounded-xl">
              {SITE_CONFIG.stackGroups.map((group) => (
                <div key={group.category} className="p-5 sm:px-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-emerald-300">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-400/15 bg-obsidian-950/75 px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
