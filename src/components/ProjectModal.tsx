import { Fragment, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-slate-400/15 bg-obsidian-950 px-1.5 py-0.5 font-mono text-[0.85em] text-teal-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      id="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm sm:items-center sm:py-12"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-enter relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-400/20 bg-obsidian-900 shadow-modal">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-400/15 bg-obsidian-950/95 px-6 py-5 backdrop-blur-md sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-emerald-300">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.language}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-slate-50 sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            id="project-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 text-slate-300 transition-colors hover:border-slate-300/40 hover:bg-slate-400/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          <p className="text-base leading-relaxed text-slate-200">{project.summary}</p>

          <dl className="grid grid-cols-1 gap-4 rounded-xl border border-slate-400/15 bg-obsidian-950/60 p-4 sm:grid-cols-3">
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-500">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-100">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-slate-400">Problem</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{renderInlineCode(project.problem)}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-slate-400">Approach</h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{renderInlineCode(project.approach)}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-obsidian-950/75 p-5">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-emerald-300">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Architecture Overview</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {project.architecture.map((layer) => (
                <div key={layer.tier} className="space-y-2 border-l border-slate-400/15 pl-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-500">
                    {layer.tier}
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {layer.nodes.map((node) => (
                      <li key={node}>{node}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-slate-400">
              Key Engineering Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-obsidian-850/70 p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-slate-300">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Testing &amp; Reliability</span>
            </div>
            <ul className="mt-3 space-y-2">
              {project.reliability.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-0.5 font-mono text-xs text-accent">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-slate-400">Stack &amp; Tooling</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-400/15 bg-obsidian-950/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 bg-obsidian-950/90 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2">
            <button
              id="project-modal-prev"
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex items-center gap-1 rounded-md border border-slate-400/20 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-300/40 hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              id="project-modal-next"
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex items-center gap-1 rounded-md border border-slate-400/20 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-300/40 hover:text-white"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            id="project-modal-repo-link"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-accent-soft"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
