'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { experience } from '@/lib/data';

export default function ExperienceTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top 70%', end: 'bottom 60%', scrub: true },
        }
      );
      gsap.fromTo(
        '[data-exp-item]',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          scrollTrigger: { trigger: rootRef.current, start: 'top 65%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          05 / Experience
        </p>
        <h2 className="mb-16 max-w-2xl font-display font-medium leading-[0.95] tracking-tightest text-clamp-h1 text-ink">
          Where I&apos;ve
          <br />
          Worked.
        </h2>

        <div ref={rootRef} className="relative max-w-2xl pl-10">
          <div className="absolute left-0 top-1 h-full w-px bg-line" aria-hidden="true">
            <div ref={lineRef} className="h-full w-full bg-signal" style={{ transform: 'scaleY(0)' }} />
          </div>

          {experience.map((job) => (
            <div key={job.company} data-exp-item className="relative mb-14 last:mb-0">
              <span
                className="absolute -left-[42px] top-1.5 h-2.5 w-2.5 rounded-full bg-signal"
                style={{ boxShadow: '0 0 12px #7CFFC4' }}
                aria-hidden="true"
              />
              <p className="mb-1 font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
                {job.period} · {job.duration}
              </p>
              <h3 className="mb-1 font-display text-2xl text-ink">{job.role}</h3>
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-signal">
                {job.company}
              </p>
              <ul className="space-y-2">
                {job.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-ink-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
