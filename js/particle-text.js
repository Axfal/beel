// Cogent Labs-style Animated Particle-Dot Typography Engine (Vanilla Canvas 2D)

export function initParticleTexts() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slots = [...document.querySelectorAll('[data-particle-text]')];
  if (reduced || !slots.length) return;

  const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';
  const SERIF = 'Georgia, "Times New Roman", serif';
  const instances = [];

  function sampleSlot(slot) {
    const rect = slot.getBoundingClientRect();
    const W = Math.max(200, Math.round(rect.width));
    const H = Math.max(140, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let canvas = slot.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      slot.appendChild(canvas);
    }
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const text = slot.getAttribute('data-particle-text') || 'beel.';
    const isSerif = slot.getAttribute('data-particle-serif') === 'true';
    const isDarkBg = !!slot.closest('[data-bg="navy"], .on-navy');

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    octx.fillStyle = '#000';
    octx.textBaseline = 'alphabetic';

    const baseSize = 180;
    const fontFamily = isSerif ? SERIF : SANS;
    const weight = isSerif ? '400' : '600';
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
    const x = (W - m2.width) / 2;
    const y = H / 2 + (asc2 - des2) / 2;
    octx.fillText(text, x, y);

    const imgData = octx.getImageData(0, 0, W, H).data;
    const step = W < 420 ? 5 : 6;
    const particles = [];

    for (let py = 0; py < H; py += step) {
      for (let px = 0; px < W; px += step) {
        const alpha = imgData[(py * W + px) * 4 + 3];
        if (alpha > 110) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 40 + Math.random() * 140;
          particles.push({
            tx: px,
            ty: py,
            x: px + Math.cos(angle) * dist,
            y: py + Math.sin(angle) * dist,
            vx: 0,
            vy: 0,
            phase: Math.random() * Math.PI * 2,
            accent: Math.random() < 0.14,
            r: (step * 0.34) + Math.random() * 0.6
          });
        }
      }
    }

    return {
      slot,
      canvas,
      ctx: canvas.getContext('2d'),
      W,
      H,
      dpr,
      isDarkBg,
      particles,
      pointer: { x: -9999, y: -9999, active: false },
      visible: false
    };
  }

  slots.forEach(slot => {
    const inst = sampleSlot(slot);
    instances.push(inst);

    slot.addEventListener('pointermove', e => {
      const r = slot.getBoundingClientRect();
      inst.pointer.x = e.clientX - r.left;
      inst.pointer.y = e.clientY - r.top;
      inst.pointer.active = true;
    });

    slot.addEventListener('pointerleave', () => {
      inst.pointer.active = false;
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const inst = instances.find(i => i.slot === entry.target);
        if (inst) inst.visible = entry.isIntersecting;
      });
    }, { threshold: 0.05 });
    instances.forEach(i => io.observe(i.slot));
  } else {
    instances.forEach(i => { i.visible = true; });
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      instances.forEach((inst, idx) => {
        const wasVisible = inst.visible;
        const updated = sampleSlot(inst.slot);
        updated.visible = wasVisible;
        instances[idx] = updated;
      });
    }, 180);
  });

  function frame(now) {
    const t = now * 0.0018;
    for (const inst of instances) {
      if (!inst.visible) continue;
      const { ctx, W, H, dpr, particles, pointer, isDarkBg } = inst;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const baseColor = isDarkBg ? 'rgba(249, 236, 224, 0.92)' : 'rgba(6, 23, 58, 0.9)';
      const accentColor = '#F29E64';

      for (const p of particles) {
        const driftX = Math.cos(t + p.phase) * 1.1;
        const driftY = Math.sin(t * 1.1 + p.phase) * 1.1;
        const targetX = p.tx + driftX;
        const targetY = p.ty + driftY;

        p.vx += (targetX - p.x) * 0.085;
        p.vy += (targetY - p.y) * 0.085;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 3600 && d2 > 1) {
            const d = Math.sqrt(d2);
            const force = (60 - d) / 60 * 5.5;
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
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
