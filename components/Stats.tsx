'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { stats } from '@/lib/data';

export default function Stats() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>('[data-stat-value]');
      nodes.forEach((node) => {
        const target = parseFloat(node.dataset.target || '0');
        const decimals = parseInt(node.dataset.decimals || '0', 10);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
          onUpdate: () => {
            node.textContent = counter.val.toFixed(decimals);
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="grid grid-cols-2 gap-8 border-t border-line pt-10 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label}>
          <p className="font-display text-4xl text-ink md:text-5xl">
            <span data-stat-value data-target={s.value} data-decimals={s.decimals}>
              0
            </span>
            <span className="text-signal">{s.suffix}</span>
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest2 text-ink-dim">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
