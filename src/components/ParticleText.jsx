'use client';

import { useEffect, useRef } from 'react';

export default function ParticleText({ text = 'beel.', serif = false, darkBg = false, className = '', style = {} }) {
  const slotRef = useRef(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';
    const SERIF = 'Georgia, "Times New Roman", serif';
    let rafId = null;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    let state = null;

    function buildParticles() {
      const rect = slot.getBoundingClientRect();
      const W = Math.max(220, Math.round(rect.width));
      const H = Math.max(150, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      let canvas = slot.querySelector('canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        slot.appendChild(canvas);
      }
      canvas.width = W * dpr;
      canvas.height = H * dpr;

      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const octx = off.getContext('2d');
      octx.fillStyle = '#000';
      octx.textBaseline = 'alphabetic';

      const baseSize = 180;
      const fontFamily = serif ? SERIF : SANS;
      const weight = serif ? '400' : '600';
      octx.font = `${weight} ${baseSize}px ${fontFamily}`;
      const m = octx.measureText(text);
      const asc = m.actualBoundingBoxAscent || baseSize * 0.72;
      const des = m.actualBoundingBoxDescent || baseSize * 0.16;
      const scale = Math.min((W * 0.9) / Math.max(1, m.width), (H * 0.82) / Math.max(1, asc + des));
      const fontSize = baseSize * scale;

      octx.font = `${weight} ${fontSize}px ${fontFamily}`;
      const m2 = octx.measureText(text);
      const asc2 = m2.actualBoundingBoxAscent || fontSize * 0.72;
      const des2 = m2.actualBoundingBoxDescent || fontSize * 0.16;
      octx.fillText(text, (W - m2.width) / 2, H / 2 + (asc2 - des2) / 2);

      const imgData = octx.getImageData(0, 0, W, H).data;
      const step = W < 420 ? 5 : 6;
      const particles = [];

      for (let py = 0; py < H; py += step) {
        for (let px = 0; px < W; px += step) {
          if (imgData[(py * W + px) * 4 + 3] > 110) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 35 + Math.random() * 120;
            particles.push({
              tx: px,
              ty: py,
              x: px + Math.cos(angle) * dist,
              y: py + Math.sin(angle) * dist,
              vx: 0,
              vy: 0,
              phase: Math.random() * Math.PI * 2,
              accent: Math.random() < 0.14,
              r: step * 0.34 + Math.random() * 0.55
            });
          }
        }
      }

      state = { canvas, ctx: canvas.getContext('2d'), W, H, dpr, particles };
    }

    buildParticles();

    const onMove = (e) => {
      const r = slot.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onResize = () => buildParticles();

    slot.addEventListener('pointermove', onMove);
    slot.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.05 })
      : null;
    io?.observe(slot);

    const frame = (now) => {
      if (visible && state) {
        const t = now * 0.0018;
        const { ctx, W, H, dpr, particles } = state;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const baseColor = darkBg ? 'rgba(255, 255, 255, 0.94)' : 'rgba(11, 14, 11, 0.92)';
        const accentColor = '#86E50F';

        for (const p of particles) {
          const targetX = p.tx + Math.cos(t + p.phase) * 1.1;
          const targetY = p.ty + Math.sin(t * 1.1 + p.phase) * 1.1;
          p.vx += (targetX - p.x) * 0.085;
          p.vy += (targetY - p.y) * 0.085;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 3600 && d2 > 1) {
              const d = Math.sqrt(d2);
              const force = ((60 - d) / 60) * 5.5;
              p.vx += (dx / d) * force;
              p.vy += (dy / d) * force;
            }
          }

          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;

          ctx.fillStyle = p.accent ? accentColor : baseColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      slot.removeEventListener('pointermove', onMove);
      slot.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [text, serif, darkBg]);

  return (
    <div
      ref={slotRef}
      className={`text-slot ${className}`}
      data-particle-text={text}
      data-particle-serif={serif ? 'true' : 'false'}
      style={style}
      aria-label={`Animated typography: ${text}`}
    />
  );
}
