'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { nav, person } from '@/lib/data';

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!rootRef.current) return;
    if (open) {
      gsap.set(rootRef.current, { display: 'flex' });
      gsap.fromTo(
        rootRef.current,
        { clipPath: 'circle(0% at 100% 0%)' },
        { clipPath: 'circle(150% at 100% 0%)', duration: 0.65, ease: 'power3.inOut' }
      );
      gsap.fromTo(
        itemsRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.2, ease: 'power3.out' }
      );
    } else {
      gsap.to(rootRef.current, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(rootRef.current, { display: 'none' });
        },
      });
    }
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[155] hidden flex-col justify-between bg-bg px-6 pb-10 pt-28"
      style={{ clipPath: 'circle(0% at 100% 0%)' }}
    >
      <ul className="flex flex-col gap-2">
        {nav.map((item, i) => (
          <li key={item.href} className="overflow-hidden">
            <a
              ref={(el) => { itemsRef.current[i] = el; }}
              href={item.href}
              onClick={onClose}
              className="block border-b border-line py-4 font-display text-4xl tracking-tightest text-ink"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest2 text-ink-dim">
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <div className="flex gap-6">
          <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
