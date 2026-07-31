'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/dist/MotionPathPlugin';
import { projects } from '@/lib/data';

const flow = projects.careerlink.flow;

export default function CareerLinkArchitecture() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-node]',
        { opacity: 0.15, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%', end: 'top 30%', scrub: true },
        }
      );

      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%', end: 'top 20%', scrub: true },
        });

        // traveling particle once the line is drawn / visible
        const particle = rootRef.current?.querySelector('[data-particle]');
        if (particle) {
          gsap.to(particle, {
            motionPath: {
              path: pathRef.current,
              align: pathRef.current,
              alignOrigin: [0.5, 0.5],
            },
            duration: 3.2,
            repeat: -1,
            ease: 'power1.inOut',
            scrollTrigger: { trigger: rootRef.current, start: 'top 70%', end: 'bottom 20%' },
          });
        }
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <svg viewBox="0 0 900 120" className="hidden w-full md:block" aria-hidden="true">
        <path
          ref={pathRef}
          d="M 60 60 C 220 20, 320 100, 450 60 C 580 20, 680 100, 840 60"
          stroke="rgba(124,255,196,0.4)"
          strokeWidth={1.4}
          fill="none"
        />
        <circle data-particle r={4} fill="#7CFFC4" style={{ filter: 'drop-shadow(0 0 6px #7CFFC4)' }} />
      </svg>

      <div className="grid grid-cols-2 gap-6 md:mt-[-30px] md:grid-cols-5 md:gap-4">
        {flow.map((stage, i) => (
          <div
            key={stage}
            data-node
            className="flex flex-col items-center gap-3 text-center"
          >
            <span className="font-mono text-[10px] text-ink-faint">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-signal/40 bg-bg-elevated font-mono text-[10px] uppercase tracking-widest text-signal">
              {stage.split(' ')[0]}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-dim">
              {stage}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
