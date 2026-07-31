'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import { projects } from '@/lib/data';
import CareerLinkArchitecture from './CareerLinkArchitecture';

const data = projects.careerlink;

export default function CareerLink() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-browser]',
        { y: 100, opacity: 0.3, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top 90%', end: 'top 45%', scrub: true },
        }
      );
      gsap.fromTo(
        '[data-dash]',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-dash-wrap]', start: 'top 78%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-full border border-signal/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal">
          Flagship Build
        </span>
      </div>

      <div className="grid gap-10 md:grid-cols-12 md:items-start md:gap-8">
        <div className="md:col-span-5">
          <p className="mb-3 font-mono text-xs text-ink-faint">{data.index}</p>
          <h3 className="mb-2 font-display text-3xl text-ink md:text-4xl">{data.name}</h3>
          <p className="mb-5 font-mono text-xs uppercase tracking-widest2 text-signal">{data.kind}</p>
          <p className="mb-6 max-w-md text-ink-dim">{data.description}</p>
          <ul className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {data.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink-dim">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mb-6 flex flex-wrap gap-2">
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
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-ink hover:text-signal"
          >
            View Source ↗
          </a>
        </div>

        <div className="md:col-span-7" data-cursor="project">
          <div
            data-browser
            className="relative overflow-hidden rounded-lg border border-line-strong bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/40" />
              <span className="ml-4 rounded-full bg-bg px-3 py-1 font-mono text-[10px] text-ink-faint">
                careerlink.app/dashboard
              </span>
            </div>
            {/* replaced by a real screenshot once
                projects.careerlink.screenshot is set in lib/data.ts */}
            {data.screenshot ? (
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={data.screenshot}
                  alt={`${data.name} dashboard screenshot`}
                  fill
                  sizes="(min-width: 768px) 700px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-3 p-5">
                <div className="col-span-1 space-y-2">
                  {['Overview', 'Postings', 'Applicants', 'Profile'].map((item) => (
                    <div key={item} className="rounded bg-bg-elevated px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-dim">
                      {item}
                    </div>
                  ))}
                </div>
                <div className="col-span-3 space-y-3">
                  <div className="h-24 rounded border border-line bg-bg-elevated" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-16 rounded border border-line bg-bg-elevated" />
                    <div className="h-16 rounded border border-line bg-bg-elevated" />
                    <div className="h-16 rounded border border-line bg-bg-elevated" />
                  </div>
                </div>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(115deg, rgba(255,255,255,0.05) 0%, transparent 30%)' }}
            />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
          System flow — how a role moves from posting to placement
        </p>
        <CareerLinkArchitecture />
      </div>

      <div data-dash-wrap className="mt-14 grid gap-4 sm:grid-cols-2">
        {[
          {
            key: 'recruiter' as const,
            label: 'Recruiter Dashboard',
            desc: 'Post roles, review applicants, manage pipeline status.',
          },
          {
            key: 'jobseeker' as const,
            label: 'Job-Seeker Dashboard',
            desc: 'Track applications, save roles, manage profile.',
          },
        ].map((d) => {
          const shot = data.dashboardScreenshots[d.key];
          return (
            <div key={d.label} data-dash className="overflow-hidden rounded-lg border border-line bg-bg-elevated">
              {shot && (
                <div className="relative aspect-[16/10] w-full border-b border-line">
                  <Image
                    src={shot}
                    alt={`${d.label} screenshot`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="p-6">
                <p className="mb-2 font-display text-lg text-ink">{d.label}</p>
                <p className="text-sm text-ink-dim">{d.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
