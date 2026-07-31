'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDone(true);
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        setDone(true);
      },
    });

    tl.set(stepsRef.current, { opacity: 0.2 });
    stepsRef.current.forEach((el, i) => {
      tl.to(el, { opacity: 1, duration: 0.12, ease: 'power1.out' }, i * 0.18);
    });
    tl.to(
      rootRef.current,
      {
        yPercent: -100,
        duration: 0.7,
        ease: 'power3.inOut',
      },
      '+=0.15'
    );

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-bg"
      role="status"
      aria-label="Loading portfolio"
    >
      <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-dim">
        Initializing<span className="text-signal">...</span>
      </p>
      <div className="mt-6 flex gap-4 font-mono text-xs text-ink-faint">
        {['01', '02', '03'].map((step, i) => (
          <span key={step} ref={(el) => { stepsRef.current[i] = el; }}>
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}
