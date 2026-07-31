'use client';

import { person } from '@/lib/data';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-ink">{person.name.toUpperCase()}</p>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
            {person.role} · {person.locationShort}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] text-ink-faint">© {year}</span>
          <button
            type="button"
            onClick={scrollTop}
            data-cursor="button"
            className="font-mono text-[11px] uppercase tracking-widest2 text-ink-dim transition-colors hover:text-signal"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
