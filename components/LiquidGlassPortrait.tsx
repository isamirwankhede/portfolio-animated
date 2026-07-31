// 'use client';

// import { useEffect, useRef } from 'react';

// type Ripple = { x: number; y: number; born: number; strength: number };
// type Particle = { x: number; y: number; vx: number; vy: number; life: number; born: number };

// /**
//  * LiquidGlassPortrait
//  * ────────────────────
//  * The hero's signature interaction. Two aligned portrait states — a plain
//  * BEFORE and a holographic AFTER — are composited on a single canvas.
//  * Cursor movement spawns ripples that:
//  *   1. Displace the BEFORE image in a coarse grid (glass/water bend)
//  *   2. Reveal the AFTER image through a soft, cursor-following mask
//  *   3. Emit a faint chromatic-aberration fringe at the reveal edge
//  *   4. Emit a glass highlight + a handful of drifting particles
//  *
//  * Implemented in Canvas 2D rather than WebGL so it degrades gracefully
//  * everywhere, including touch. Replace /public/portrait-before.svg and
//  * /public/portrait-after.svg with real photography — see README.
//  */
// export default function LiquidGlassPortrait({
//   beforeSrc = '/portrait-before.svg',
//   afterSrc = '/portrait-after.svg',
// }: {
//   beforeSrc?: string;
//   afterSrc?: string;
// }) {
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const wrapRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const wrap = wrapRef.current;
//     if (!canvas || !wrap) return;

//     const ctx = canvas.getContext('2d', { alpha: true });
//     if (!ctx) return;

//     const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

//     const beforeImg = new Image();
//     const afterImg = new Image();
//     beforeImg.src = beforeSrc;
//     afterImg.src = afterSrc;

//     let ready = false;
//     let raf = 0;
//     let dpr = Math.min(window.devicePixelRatio || 1, 2);
//     let W = 0;
//     let H = 0;

//     const GRID_COLS = 22;
//     let gridRows = 22;

//     const ripples: Ripple[] = [];
//     const particles: Particle[] = [];

//     // pointer state
//     const pointer = { x: -9999, y: -9999, active: false, lastMove: 0 };
//     const revealR = { current: 0, target: 0 }; // reveal radius, animated
//     let lastSpawn = 0;

//     function resize() {
//       const rect = wrap!.getBoundingClientRect();
//       W = rect.width;
//       H = rect.height;
//       gridRows = Math.max(10, Math.round((GRID_COLS * H) / W));
//       canvas!.width = W * dpr;
//       canvas!.height = H * dpr;
//       canvas!.style.width = `${W}px`;
//       canvas!.style.height = `${H}px`;
//       ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
//     }

//     function spawnParticles(x: number, y: number, n = 2) {
//       for (let i = 0; i < n; i++) {
//         particles.push({
//           x,
//           y,
//           vx: (Math.random() - 0.5) * 26,
//           vy: -Math.random() * 30 - 6,
//           life: 700 + Math.random() * 500,
//           born: performance.now(),
//         });
//       }
//       if (particles.length > 90) particles.splice(0, particles.length - 90);
//     }

//     function onMove(e: PointerEvent) {
//       const rect = wrap!.getBoundingClientRect();
//       pointer.x = e.clientX - rect.left;
//       pointer.y = e.clientY - rect.top;
//       pointer.active = true;
//       pointer.lastMove = performance.now();
//       revealR.target = Math.max(W, H) * 0.4;

//       const now = performance.now();
//       if (now - lastSpawn > 55) {
//         ripples.push({ x: pointer.x, y: pointer.y, born: now, strength: 1 });
//         spawnParticles(pointer.x, pointer.y, 3);
//         lastSpawn = now;
//         if (ripples.length > 14) ripples.shift();
//       }
//     }

//     function onLeave() {
//       pointer.active = false;
//       revealR.target = 0;
//     }

//     function draw() {
//       raf = requestAnimationFrame(draw);
//       if (!ready || W === 0) return;
//       const now = performance.now();

//       // ease reveal radius
//       revealR.current += (revealR.target - revealR.current) * 0.09;

//       ctx!.clearRect(0, 0, W, H);

//       // ── 1. displaced BEFORE image via coarse grid slices ──────────
//       const cellW = W / GRID_COLS;
//       const cellH = H / gridRows;
//       const settling = now - pointer.lastMove > 260;

//       for (let gy = 0; gy < gridRows; gy++) {
//         for (let gx = 0; gx < GRID_COLS; gx++) {
//           const cx = gx * cellW + cellW / 2;
//           const cy = gy * cellH + cellH / 2;

//           let dx = 0;
//           let dy = 0;

//           if (!reducedMotion) {
//             for (const r of ripples) {
//               const age = (now - r.born) / 1000;
//               if (age > 1.3) continue;
//               const dist = Math.hypot(cx - r.x, cy - r.y);
//               const wave = Math.sin(dist * 0.09 - age * 9) * Math.exp(-age * 2.6) * Math.exp(-dist * 0.01);
//               const amp = settling ? wave * 4 : wave * 9;
//               const ang = Math.atan2(cy - r.y, cx - r.x);
//               dx += Math.cos(ang) * amp;
//               dy += Math.sin(ang) * amp;
//             }
//           }

//           const sx = (gx / GRID_COLS) * beforeImg.naturalWidth;
//           const sy = (gy / gridRows) * beforeImg.naturalHeight;
//           const sw = beforeImg.naturalWidth / GRID_COLS + 1;
//           const sh = beforeImg.naturalHeight / gridRows + 1;

//           ctx!.drawImage(
//             beforeImg,
//             sx,
//             sy,
//             sw,
//             sh,
//             gx * cellW + dx - 0.5,
//             gy * cellH + dy - 0.5,
//             cellW + 1,
//             cellH + 1
//           );
//         }
//       }

//       // ── 2. AFTER image revealed through soft cursor mask ──────────
//       if (revealR.current > 1) {
//         ctx!.save();
//         const grad = ctx!.createRadialGradient(
//           pointer.x,
//           pointer.y,
//           0,
//           pointer.x,
//           pointer.y,
//           revealR.current
//         );
//         grad.addColorStop(0, 'rgba(255,255,255,1)');
//         grad.addColorStop(0.7, 'rgba(255,255,255,0.85)');
//         grad.addColorStop(1, 'rgba(255,255,255,0)');

//         ctx!.beginPath();
//         ctx!.arc(pointer.x, pointer.y, revealR.current, 0, Math.PI * 2);
//         ctx!.clip();

//         // subtle chromatic aberration fringe: draw after-image 3x offset
//         const offsets: [number, number, string][] = [
//           [-1.6, 0, 'rgba(255,90,90,0.35)'],
//           [1.6, 0, 'rgba(90,255,220,0.35)'],
//           [0, 0, 'rgba(255,255,255,1)'],
//         ];
//         ctx!.globalCompositeOperation = 'lighter';
//         for (const [ox, oy, tint] of offsets) {
//           ctx!.globalAlpha = tint === 'rgba(255,255,255,1)' ? 1 : 0.5;
//           ctx!.drawImage(afterImg, ox, oy, W, H);
//         }
//         ctx!.globalAlpha = 1;
//         ctx!.globalCompositeOperation = 'source-over';

//         // mask edge fade
//         ctx!.fillStyle = grad;
//         ctx!.globalCompositeOperation = 'destination-in';
//         ctx!.fillRect(0, 0, W, H);
//         ctx!.restore();
//       }

//       // ── 3. glass highlight ─────────────────────────────────────────
//       if (pointer.active && revealR.current > 4) {
//         ctx!.save();
//         const hl = ctx!.createRadialGradient(
//           pointer.x - revealR.current * 0.25,
//           pointer.y - revealR.current * 0.3,
//           0,
//           pointer.x,
//           pointer.y,
//           revealR.current * 0.9
//         );
//         hl.addColorStop(0, 'rgba(255,255,255,0.16)');
//         hl.addColorStop(0.4, 'rgba(255,255,255,0.04)');
//         hl.addColorStop(1, 'rgba(255,255,255,0)');
//         ctx!.globalCompositeOperation = 'screen';
//         ctx!.fillStyle = hl;
//         ctx!.beginPath();
//         ctx!.arc(pointer.x, pointer.y, revealR.current, 0, Math.PI * 2);
//         ctx!.fill();
//         ctx!.restore();
//       }

//       // ── 4. particles ────────────────────────────────────────────────
//       for (let i = particles.length - 1; i >= 0; i--) {
//         const p = particles[i];
//         const age = now - p.born;
//         if (age > p.life) {
//           particles.splice(i, 1);
//           continue;
//         }
//         const t = age / p.life;
//         const x = p.x + p.vx * t;
//         const y = p.y + p.vy * t;
//         ctx!.beginPath();
//         ctx!.fillStyle = `rgba(124,255,196,${0.5 * (1 - t)})`;
//         ctx!.arc(x, y, 1.4 * (1 - t) + 0.4, 0, Math.PI * 2);
//         ctx!.fill();
//       }

//       // prune old ripples
//       while (ripples.length && now - ripples[0].born > 1300) ripples.shift();
//     }

//     let loaded = 0;
//     const onImgLoad = () => {
//       loaded += 1;
//       if (loaded === 2) {
//         ready = true;
//         resize();
//       }
//     };
//     beforeImg.onload = onImgLoad;
//     afterImg.onload = onImgLoad;

//     const ro = new ResizeObserver(resize);
//     ro.observe(wrap);

//     wrap.addEventListener('pointermove', onMove);
//     wrap.addEventListener('pointerleave', onLeave);
//     wrap.addEventListener(
//       'pointerdown',
//       (e) => onMove(e as unknown as PointerEvent)
//     );

//     raf = requestAnimationFrame(draw);

//     return () => {
//       cancelAnimationFrame(raf);
//       ro.disconnect();
//       wrap.removeEventListener('pointermove', onMove);
//       wrap.removeEventListener('pointerleave', onLeave);
//     };
//   }, [beforeSrc, afterSrc]);

//   return (
//     <div
//       ref={wrapRef}
//       data-cursor="hero"
//       className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-sm border border-line touch-none select-none md:max-w-[460px]"
//     >
//       <canvas ref={canvasRef} className="block h-full w-full" />
//       <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.03]" />
//     </div>
//   );
// }



'use client';

import { useEffect, useRef } from 'react';

type Ripple = { x: number; y: number; born: number; strength: number };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; born: number };

/**
 * LiquidGlassPortrait
 * ────────────────────
 * The hero's signature interaction. Two aligned portrait states — a plain
 * BEFORE and a holographic AFTER — are composited on a single canvas.
 * Cursor movement spawns ripples that:
 *   1. Displace the BEFORE image in a coarse grid (glass/water bend)
 *   2. Reveal the AFTER image through a crisp, hard-edged cursor mask —
 *      no gradient wash, no glow/highlight overlay, no chromatic tint.
 *   3. Emit a handful of drifting particles.
 *
 * Implemented in Canvas 2D so it degrades gracefully everywhere,
 * including touch. Replace /public/portrait-before.svg and
 * /public/portrait-after.svg with real photography — see README.
 */
export default function LiquidGlassPortrait({
  beforeSrc = '/portrait-before.svg',
  afterSrc = '/portrait-after.svg',
}: {
  beforeSrc?: string;
  afterSrc?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const beforeImg = new Image();
    const afterImg = new Image();
    beforeImg.src = beforeSrc;
    afterImg.src = afterSrc;

    let ready = false;
    let raf = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;

    const GRID_COLS = 22;
    let gridRows = 22;

    const ripples: Ripple[] = [];
    const particles: Particle[] = [];

    // pointer state
    const pointer = { x: -9999, y: -9999, active: false, lastMove: 0 };
    const revealR = { current: 0, target: 0 }; // reveal radius, animated
    let lastSpawn = 0;

    function resize() {
      const rect = wrap!.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      gridRows = Math.max(10, Math.round((GRID_COLS * H) / W));
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnParticles(x: number, y: number, n = 2) {
      for (let i = 0; i < n; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 26,
          vy: -Math.random() * 30 - 6,
          life: 700 + Math.random() * 500,
          born: performance.now(),
        });
      }
      if (particles.length > 90) particles.splice(0, particles.length - 90);
    }

    function onMove(e: PointerEvent) {
      const rect = wrap!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      pointer.lastMove = performance.now();
      revealR.target = Math.max(W, H) * 0.4;

      const now = performance.now();
      if (now - lastSpawn > 55) {
        ripples.push({ x: pointer.x, y: pointer.y, born: now, strength: 1 });
        spawnParticles(pointer.x, pointer.y, 3);
        lastSpawn = now;
        if (ripples.length > 14) ripples.shift();
      }
    }

    function onLeave() {
      pointer.active = false;
      revealR.target = 0;
    }

    function draw() {
      raf = requestAnimationFrame(draw);
      if (!ready || W === 0) return;
      const now = performance.now();

      // ease reveal radius
      revealR.current += (revealR.target - revealR.current) * 0.09;

      ctx!.clearRect(0, 0, W, H);

      // Base layer: full BEFORE image, undisplaced. Sits behind the
      // rippled tiles below so no gap ever exposes the canvas background.
      ctx!.drawImage(beforeImg, 0, 0, W, H);

      // ── 1. displaced BEFORE image via coarse grid slices ──────────
      const cellW = W / GRID_COLS;
      const cellH = H / gridRows;
      const settling = now - pointer.lastMove > 260;

      for (let gy = 0; gy < gridRows; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const cx = gx * cellW + cellW / 2;
          const cy = gy * cellH + cellH / 2;

          let dx = 0;
          let dy = 0;

          if (!reducedMotion) {
            for (const r of ripples) {
              const age = (now - r.born) / 1000;
              if (age > 1.3) continue;
              const dist = Math.hypot(cx - r.x, cy - r.y);
              const wave = Math.sin(dist * 0.09 - age * 9) * Math.exp(-age * 2.6) * Math.exp(-dist * 0.01);
              const amp = settling ? wave * 4 : wave * 9;
              const ang = Math.atan2(cy - r.y, cx - r.x);
              dx += Math.cos(ang) * amp;
              dy += Math.sin(ang) * amp;
            }
          }

          const sx = (gx / GRID_COLS) * beforeImg.naturalWidth;
          const sy = (gy / gridRows) * beforeImg.naturalHeight;
          const sw = beforeImg.naturalWidth / GRID_COLS + 1;
          const sh = beforeImg.naturalHeight / gridRows + 1;

          ctx!.drawImage(
            beforeImg,
            sx,
            sy,
            sw,
            sh,
            gx * cellW + dx - 0.5,
            gy * cellH + dy - 0.5,
            cellW + 1,
            cellH + 1
          );
        }
      }

      // ── 2. AFTER image revealed through a crisp cursor mask ───────
      // Plain circular clip, single image draw. No gradient, no tint
      // duplicates, no glow — just a clean window into the AFTER image.
      if (revealR.current > 1) {
        ctx!.save();
        ctx!.beginPath();
        ctx!.arc(pointer.x, pointer.y, revealR.current, 0, Math.PI * 2);
        ctx!.clip();
        ctx!.drawImage(afterImg, 0, 0, W, H);
        ctx!.restore();
      }

      // ── 3. particles ────────────────────────────────────────────────
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const age = now - p.born;
        if (age > p.life) {
          particles.splice(i, 1);
          continue;
        }
        const t = age / p.life;
        const x = p.x + p.vx * t;
        const y = p.y + p.vy * t;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(124,255,196,${0.5 * (1 - t)})`;
        ctx!.arc(x, y, 1.4 * (1 - t) + 0.4, 0, Math.PI * 2);
        ctx!.fill();
      }

      // prune old ripples
      while (ripples.length && now - ripples[0].born > 1300) ripples.shift();
    }

    let loaded = 0;
    const onImgLoad = () => {
      loaded += 1;
      if (loaded === 2) {
        ready = true;
        resize();
      }
    };
    beforeImg.onload = onImgLoad;
    afterImg.onload = onImgLoad;

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener(
      'pointerdown',
      (e) => onMove(e as unknown as PointerEvent)
    );

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [beforeSrc, afterSrc]);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-sm border border-line touch-none select-none md:max-w-[460px]"
      style={{ cursor: 'default' }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.03]" />
    </div>
  );
}