'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (max-width: 860px)').matches;
    if (isTouch) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      gsap.to(dot, { x: pos.x, y: pos.y, duration: 0.08, ease: 'none' });
    };
    window.addEventListener('mousemove', onMove);

    const ticker = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      gsap.set(ring, { x: ringPos.x, y: ringPos.y });
    };
    gsap.ticker.add(ticker);

    const setState = (mode: 'default' | 'hero' | 'project' | 'button') => {
      if (mode === 'default') {
        gsap.to(ring, { width: 44, height: 44, borderColor: 'rgba(237,238,235,0.5)', backgroundColor: 'transparent', duration: 0.35 });
        gsap.to(label, { opacity: 0, duration: 0.2 });
      } else if (mode === 'hero') {
        gsap.to(ring, { width: 96, height: 96, borderColor: 'rgba(124,255,196,0.6)', backgroundColor: 'rgba(124,255,196,0.06)', duration: 0.35 });
        label.textContent = 'EXPLORE ✦';
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else if (mode === 'project') {
        gsap.to(ring, { width: 120, height: 120, borderColor: 'rgba(124,255,196,0.6)', backgroundColor: 'rgba(10,11,13,0.75)', duration: 0.35 });
        label.textContent = 'VIEW PROJECT ↗';
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else if (mode === 'button') {
        gsap.to(ring, { width: 64, height: 64, borderColor: 'rgba(124,255,196,0.8)', backgroundColor: 'rgba(124,255,196,0.1)', duration: 0.3 });
        gsap.to(label, { opacity: 0, duration: 0.2 });
      }
    };

    const handleOver = (e: Event) => {
      const el = e.target as HTMLElement;
      const target = el.closest('[data-cursor]') as HTMLElement | null;
      if (!target) return;
      setState((target.dataset.cursor as any) || 'default');
    };
    const handleOut = (e: Event) => {
      const el = e.target as HTMLElement;
      const target = el.closest('[data-cursor]') as HTMLElement | null;
      if (!target) return;
      setState('default');
    };

    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    // Magnetic buttons
    const magnets = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
    const magnetHandlers: Array<() => void> = [];
    magnets.forEach((magnet) => {
      const onMouseMove = (e: MouseEvent) => {
        const rect = magnet.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        gsap.to(magnet, { x: relX * 0.35, y: relY * 0.35, duration: 0.5, ease: 'power3.out' });
      };
      const onMouseLeave = () => {
        gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      };
      magnet.addEventListener('mousemove', onMouseMove);
      magnet.addEventListener('mouseleave', onMouseLeave);
      magnetHandlers.push(() => {
        magnet.removeEventListener('mousemove', onMouseMove);
        magnet.removeEventListener('mouseleave', onMouseLeave);
      });
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      gsap.ticker.remove(ticker);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      magnetHandlers.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring hidden md:flex">
        <span ref={labelRef} className="cursor-label text-ink" />
      </div>
    </>
  );
}
