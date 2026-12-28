import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

function ArchitecturePreview({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="rounded-lg border border-slate-400/15 bg-obsidian-950/75 p-4 font-mono">
      <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          System layers
        </span>
        <span>{project.year}</span>
      </div>
      <div className="space-y-2.5">
        {project.architecture.map((layer) => (
          <div key={layer.tier} className="space-y-1">
            <div className="text-[10px] uppercase tracking-[0.08em] text-slate-500">{layer.tier}</div>
            <div className="flex flex-wrap gap-1.5">
              {layer.nodes.map((node) => (
                <span
                  key={node}
                  className="rounded border border-slate-400/15 bg-obsidian-900/95 px-2 py-1 text-[11px] text-slate-200"
                >
                  {node}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-400/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">01 / Featured Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-4xl"
            >
              Selected engineering projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Click any project to inspect the problem, architecture, reliability checks, and source repository.
          </p>
        </div>

        <div className="space-y-6">
          {featured && (
            <article className="surface-card surface-card-interactive group overflow-hidden rounded-xl p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-emerald-300">{featured.category}</span>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400">{featured.language}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-slate-50 sm:text-3xl">
                      <button
                        id={`project-title-${featured.slug}`}
                        type="button"
                        onClick={() => onSelectProject(featured)}
                        className="p-0 text-left transition-colors hover:text-emerald-300 focus:outline-none focus-visible:underline"
                      >
                        {featured.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-base font-medium text-slate-200">{featured.tagline}</p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">{featured.summary}</p>
                  </div>

                  <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-400/15 py-4">
                    {featured.stats.map((stat) => (
                      <div key={stat.label}>
                        <dt className="font-mono text-[11px] text-slate-500">{stat.label}</dt>
                        <dd className="mt-0.5 text-sm font-medium text-slate-200">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      id={`project-open-${featured.slug}`}
                      type="button"
                      onClick={() => onSelectProject(featured)}
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={featured.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-300/40 hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <ArchitecturePreview project={featured} />
                  <div className="mt-3 overflow-x-auto rounded-lg border border-slate-400/10 bg-obsidian-950/60 px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-400">
                    <div className="mb-1.5 text-slate-500"># {featured.snippetTitle}</div>
                    {featured.snippetLines.slice(0, 4).map((line) => (
                      <div key={line} className="whitespace-nowrap text-teal-300/90">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondary.map((project) => (
              <article
                key={project.id}
                className="surface-card surface-card-interactive flex h-full flex-col justify-between rounded-xl p-6 sm:p-7"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-emerald-300">{project.category}</span>
                    <span className="text-slate-500">{project.language}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-slate-50">
                    <button
                      id={`project-title-${project.slug}`}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="p-0 text-left transition-colors hover:text-emerald-300 focus:outline-none focus-visible:underline"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-200">{project.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>

                  <div className="mt-5 overflow-x-auto rounded-lg border border-slate-400/10 bg-obsidian-950/70 px-4 py-3 font-mono text-[11px] leading-relaxed">
                    <div className="mb-1 text-slate-500"># {project.snippetTitle}</div>
                    {project.snippetLines.map((line) => (
                      <div key={line} className="whitespace-nowrap text-slate-300">
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded border border-slate-400/15 bg-obsidian-850/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 pt-5">
                  <button
                    id={`project-open-${project.slug}`}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200 focus:outline-none focus-visible:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-100"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
