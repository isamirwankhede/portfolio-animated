'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

type Day = { date: string; count: number };

function levelFor(count: number, max: number) {
  if (count === 0) return 0;
  const ratio = count / Math.max(max, 1);
  if (ratio > 0.75) return 4;
  if (ratio > 0.5) return 3;
  if (ratio > 0.25) return 2;
  return 1;
}

const levelColor = [
  'rgba(237,238,235,0.06)',
  'rgba(124,255,196,0.28)',
  'rgba(124,255,196,0.5)',
  'rgba(124,255,196,0.72)',
  '#7CFFC4',
];

export default function ContributionGrid({ days }: { days: Day[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; date: string; count: number } | null>(
    null
  );

  const max = Math.max(...days.map((d) => d.count), 1);
  // group into weeks (columns) of 7
  const weeks: Day[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cell]',
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: { each: 0.0015, from: 'start' },
          ease: 'power1.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [days]);

  return (
    <div ref={rootRef} className="relative">
      <div className="flex gap-[3px] overflow-x-auto no-scrollbar pb-2">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((d) => (
              <div
                key={d.date}
                data-cell
                onMouseEnter={(e) => {
                  const rect = (e.target as HTMLElement).getBoundingClientRect();
                  setTooltip({ x: rect.left, y: rect.top, date: d.date, count: d.count });
                }}
                onMouseLeave={() => setTooltip(null)}
                className="h-[11px] w-[11px] rounded-[2px] transition-transform duration-150 hover:scale-125"
                style={{ background: levelColor[levelFor(d.count, max)] }}
              />
            ))}
          </div>
        ))}
      </div>

      {tooltip && (
        <div
          className="glass pointer-events-none fixed z-[250] rounded px-3 py-2 font-mono text-[10px] text-ink"
          style={{ left: tooltip.x, top: tooltip.y - 46 }}
        >
          <p className="text-ink-dim">{tooltip.date}</p>
          <p className="text-signal">{tooltip.count} contribution{tooltip.count === 1 ? '' : 's'}</p>
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        Less
        {levelColor.map((c, i) => (
          <span key={i} className="h-[10px] w-[10px] rounded-[2px]" style={{ background: c }} />
        ))}
        More
      </div>
    </div>
  );
}
