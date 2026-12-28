import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  const githubUrl = SITE_CONFIG.socials.find((s) => s.id === 'github')?.url ?? 'https://github.com/kogulan';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-400/15 bg-obsidian-950/85 backdrop-blur-md'
          : 'border-b border-transparent bg-obsidian-950/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          id="nav-brand"
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="text-accent transition-transform duration-200 group-hover:translate-x-0.5">&gt;_</span>
          <span>kogulan</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={`#${link.id}`}
                className={`rounded-md px-3.5 py-2 text-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-slate-400/10 text-slate-100'
                    : 'text-slate-400 hover:bg-slate-400/5 hover:text-slate-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <span className="mx-2 h-4 w-px bg-slate-400/20" aria-hidden="true" />
          <a
            id="nav-github"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-slate-400/20 bg-obsidian-900/90 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-accent/45 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </nav>

        <button
          id="nav-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-400/20 text-slate-200 transition-colors hover:border-slate-300/40 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-slate-400/15 bg-obsidian-900/95 px-5 py-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-slate-400/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-slate-400/20 bg-obsidian-850 px-3 py-2.5 text-sm text-slate-100"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
