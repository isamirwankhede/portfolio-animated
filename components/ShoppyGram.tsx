'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import { projects } from '@/lib/data';

const data = projects.shoppygram;

export default function ShoppyGram() {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 90, scale: 0.94, opacity: 0.4 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: cardRef.current, start: 'top 95%', end: 'top 55%', scrub: true },
        }
      );
    }, cardRef);
    return () => ctx.revert();
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: relX * 8,
      rotateX: -relY * 8,
      duration: 0.6,
      ease: 'power3.out',
      transformPerspective: 900,
    });
  };
  const onLeave = () => {
    gsap.to(frameRef.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <div ref={cardRef} className="grid gap-10 md:grid-cols-12 md:items-center md:gap-6">
      <div className="order-2 md:order-1 md:col-span-5">
        <p className="mb-3 font-mono text-xs text-ink-faint">{data.index}</p>
        <h3 className="mb-2 font-display text-3xl text-ink md:text-4xl">{data.name}</h3>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-signal">{data.kind}</p>
        <p className="mb-6 max-w-md text-ink-dim">{data.description}</p>
        <ul className="mb-6 space-y-2">
          {data.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-ink-dim">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal" />
              {f}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {data.tech.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-dim">
              {t}
            </span>
          ))}
        </div>
        <a
          href={data.links.github}
          target="_blank"
          rel="noreferrer"
          data-cursor="button"
          className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-ink hover:text-signal"
        >
          View Source ↗
        </a>
      </div>

      <div
        className="order-1 md:order-2 md:col-span-7"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="project"
        style={{ perspective: 1000 }}
      >
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-lg border border-line-strong bg-surface shadow-2xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* browser chrome */}
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
            <span className="ml-4 rounded-full bg-bg px-3 py-1 font-mono text-[10px] text-ink-faint">
              shoppygram.app
            </span>
          </div>

          {/* mock storefront — replaced by a real screenshot once
              projects.shoppygram.screenshot is set in lib/data.ts */}
          {data.screenshot ? (
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={data.screenshot}
                alt={`${data.name} interface screenshot`}
                fill
                sizes="(min-width: 768px) 700px, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3 p-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded border border-line bg-bg-elevated p-3">
                  <div className="mb-3 aspect-square rounded bg-gradient-to-br from-[#1c2027] to-[#101216]" />
                  <div className="mb-1 h-2 w-3/4 rounded bg-line-strong" />
                  <div className="h-2 w-1/2 rounded bg-line" />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-line px-5 py-4">
            <div className="h-2 w-24 rounded bg-line-strong" />
            <div className="rounded-full bg-signal px-4 py-1.5 font-mono text-[10px] text-bg">CART · 3</div>
          </div>

          {/* glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'linear-gradient(115deg, rgba(255,255,255,0.06) 0%, transparent 35%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
