import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-400/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
          <span className="text-slate-300">&copy; {new Date().getFullYear()} {SITE_CONFIG.name}</span>
          <span aria-hidden="true">·</span>
          <span>Built with React, TypeScript &amp; Tailwind CSS</span>
        </div>

        <a
          id="footer-back-to-top"
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-slate-400 transition-colors hover:text-emerald-300"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
