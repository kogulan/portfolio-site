import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { TERMINAL_TABS } from '../data/portfolio';

export function TerminalCard() {
  const [activeTabId, setActiveTabId] = useState(TERMINAL_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeTab = TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0];

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="surface-card overflow-hidden rounded-xl">
      <div className="flex items-center justify-between border-b border-slate-400/15 bg-obsidian-950/70 px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/75" />
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>kogulan@oci-vm</span>
        </div>
        <button
          id="terminal-copy-cmd"
          type="button"
          onClick={handleCopyCommand}
          title={`Copy command: ${activeTab.command}`}
          aria-label={`Copy command ${activeTab.command}`}
          className="inline-flex h-7 w-7 items-center justify-center rounded border border-transparent text-slate-400 transition-colors hover:border-slate-400/20 hover:bg-slate-400/10 hover:text-slate-100"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Inspect system snapshots"
        className="flex gap-1 border-b border-slate-400/15 bg-obsidian-900/60 px-3 pt-2"
      >
        {TERMINAL_TABS.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`terminal-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveTabId(tab.id)}
              className={`rounded-t-md border-b-2 px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? 'border-accent bg-obsidian-850/90 text-slate-100'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
        <div className="flex items-center gap-2 text-slate-200">
          <span className="select-none text-accent">$</span>
          <span className="truncate">{activeTab.command}</span>
        </div>

        <dl className="space-y-2.5 border-l border-slate-400/15 pl-4">
          {activeTab.lines.map((line, index) => {
            const toneClass =
              line.tone === 'accent'
                ? 'text-emerald-300'
                : line.tone === 'teal'
                  ? 'text-teal-300'
                  : line.tone === 'muted'
                    ? 'text-slate-400'
                    : 'text-slate-200';

            return (
              <div key={`${activeTab.id}-${index}`} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                {line.key && (
                  <dt className="shrink-0 text-xs text-slate-500 sm:min-w-[9.5rem]">{line.key}</dt>
                )}
                <dd className={toneClass}>{line.value}</dd>
              </div>
            );
          })}
        </dl>

        <div className="flex items-center justify-between border-t border-slate-400/10 pt-3 text-[11px] text-slate-500">
          <span>Interactive snapshot</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400/90">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            ready
          </span>
        </div>
      </div>
    </div>
  );
}
