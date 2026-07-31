'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { person } from '@/lib/data';
import LiquidGlassPortrait from './LiquidGlassPortrait';

// ── Swap in your real photos here ──────────────────────────────────
// 1. Export two same-crop, same-resolution images (headshot + shoulders).
// 2. Drop them in /public — e.g. /public/portrait-before.jpg and
//    /public/portrait-after.jpg (the "scanned" / holographic edit).
// 3. Update the two paths below. That's it.
const PORTRAIT_BEFORE = '/portrait-before.png';
const PORTRAIT_AFTER = '/portrait-after.png';

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.55, defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '[data-reveal-name]',
        { yPercent: 110 },
        { yPercent: 0, duration: 1, stagger: 0.08 }
      )
        .fromTo(
          '[data-reveal-role]',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.06 },
          '-=0.6'
        )
        .fromTo(
          '[data-portrait]',
          { scale: 1.12, opacity: 0, clipPath: 'inset(8% 8% 8% 8%)' },
          { scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1 },
          '-=0.7'
        )
        .fromTo(
          '[data-fade]',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 },
          '-=0.6'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-8 pt-28 md:px-10 md:pb-10 md:pt-32"
    >
      {/* ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 78% 18%, rgba(124,255,196,0.08), transparent 60%)',
        }}
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6">
        <div className="order-2 md:order-1 md:col-span-7">
          <p data-fade className="mb-5 font-mono text-xs uppercase tracking-widest2 text-signal">
            {person.brand}
          </p>

          <h1 className="font-display font-medium leading-[0.92] tracking-tightest text-clamp-hero text-ink">
            <span className="block overflow-hidden">
              <span ref={line1} data-reveal-name className="block">
                {person.firstName.toUpperCase()}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={line2} data-reveal-name className="block">
                {person.lastName.toUpperCase()}
              </span>
            </span>
          </h1>

          <div className="mt-6 overflow-hidden">
            <p data-reveal-role className="font-mono text-sm uppercase tracking-widest2 text-ink-dim md:text-base">
              Frontend &amp;
              <br />
              MERN Stack
              <br />
              Developer
            </p>
          </div>

          <p data-fade className="mt-8 max-w-md text-lg text-ink-dim md:text-xl">
            {person.tagline}
          </p>

          <div data-fade className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              data-cursor="button"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-3.5 font-mono text-xs uppercase tracking-widest2 text-bg transition-transform"
            >
              View Work
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="button"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:border-signal hover:text-signal"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end">
          <div data-portrait>
            <LiquidGlassPortrait beforeSrc={PORTRAIT_BEFORE} afterSrc={PORTRAIT_AFTER} />
          </div>
        </div>
      </div>

      <div data-fade className="mt-14 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest2 text-ink-faint md:mt-0">
        <span>{person.locationShort}</span>
        <span className="flex items-center gap-2">
          Scroll to explore
          <span className="inline-block h-3 w-px animate-pulse bg-signal" aria-hidden="true" />
          ↓
        </span>
      </div>
    </section>
  );
}
