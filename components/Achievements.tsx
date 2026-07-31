'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { achievements } from '@/lib/data';

export default function Achievements() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-strip]',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          scrollTrigger: { trigger: rootRef.current, start: 'top 80%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          07 / Achievements
        </p>

        <div ref={rootRef} className="divide-y divide-line border-t border-line">
          {achievements.map((a) => (
            <div
              key={a.label}
              data-strip
              data-cursor="default"
              className="group flex flex-col justify-between gap-2 py-6 transition-all duration-300 hover:pl-4 sm:flex-row sm:items-center"
            >
              <p className="font-display text-xl text-ink transition-colors group-hover:text-signal md:text-2xl">
                {a.label}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
                {a.meta}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
