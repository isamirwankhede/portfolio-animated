'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { about } from '@/lib/data';
import Stats from './Stats';

export default function About() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-heading-line]',
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%' },
        }
      );
      gsap.utils.toArray<HTMLElement>('[data-para]').forEach((p) => {
        gsap.fromTo(
          p,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: p, start: 'top 88%', end: 'top 55%', scrub: true },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={rootRef} className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          {about.eyebrow}
        </p>

        <h2 className="mb-14 font-display font-medium leading-[0.95] tracking-tightest text-clamp-h1 text-ink">
          {about.heading.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span data-heading-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h2>

        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-1">
            {about.paragraphs.map((p) => (
              <p
                key={p}
                data-para
                className="mb-6 max-w-xl text-lg leading-relaxed text-ink-dim last:mb-0 md:text-xl"
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Stats />
        </div>
      </div>
    </section>
  );
}
