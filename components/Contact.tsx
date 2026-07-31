'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { person } from '@/lib/data';

export default function Contact() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const root = rootRef.current;
    if (!heading || !root) return;

    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(heading, {
        x: relX * 22,
        y: relY * 14,
        rotateX: -relY * 4,
        rotateY: relX * 4,
        duration: 0.9,
        ease: 'power3.out',
        transformPerspective: 800,
      });
    };
    const onLeave = () => {
      gsap.to(heading, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.5)' });
    };

    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseleave', onLeave);
    return () => {
      root.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={rootRef}
      className="relative overflow-hidden border-t border-line px-6 py-32 md:px-10 md:py-48"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 40%, rgba(124,255,196,0.06), transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-[1200px] text-center">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">08 / Contact</p>

        <h2
          ref={headingRef}
          className="mx-auto mb-8 max-w-4xl font-display font-medium leading-[0.92] tracking-tightest text-clamp-h1 text-ink"
          style={{ willChange: 'transform' }}
        >
          Let&apos;s Build
          <br />
          Something
          <br />
          <span className="text-signal">Impossible.</span>
        </h2>

        <p className="mx-auto mb-12 max-w-md text-ink-dim">
          Have an idea, project or opportunity? Let&apos;s create something meaningful.
        </p>

        <a
          href={`mailto:${person.email}`}
          data-cursor="button"
          data-magnetic
          className="group inline-flex items-center gap-3 rounded-full bg-signal px-9 py-4 font-mono text-xs uppercase tracking-widest2 text-bg"
        >
          Contact Me
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>

        <div className="mt-16 flex flex-col items-center gap-3 font-mono text-xs uppercase tracking-widest2 text-ink-dim sm:flex-row sm:justify-center sm:gap-10">
          <a href={`mailto:${person.email}`} className="hover:text-signal">
            {person.email}
          </a>
          <a href={person.github} target="_blank" rel="noreferrer" className="hover:text-signal">
            GitHub ↗
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="hover:text-signal">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
