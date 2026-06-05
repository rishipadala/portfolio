'use client';
import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

export default function ProfileCard() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const photoRef = useRef(null);
  const raf = useRef(null);

  const state = useRef({
    rx: 0, ry: 0,
    trx: 0, try: 0,
    vrx: 0, vry: 0,
    isDragging: false,
    startX: 0, startY: 0,
    mouseX: 0.5, mouseY: 0.5,
    isHovering: false,
    time: 0,
  });

  /**
   * Geometry (all relative to container size):
   *  photoRadius  = 0.25 * min(w,h)   → at 480px: 120px
   *  coreRadius   = photoRadius + 15   → 135px   (15px clear gap from photo)
   *  baseRadius   = photoRadius + 43   → 163px   (43px clear gap from photo, innermost segment ring)
   *  ring[0]      = baseRadius + 0     → 163px
   *  ring[1]      = baseRadius + 22    → 185px
   *  ring[2]      = baseRadius + 44    → 207px
   *  particles    = baseRadius ± wobble
   */
  const drawPortal = useCallback((ctx, w, h, t, mouseX, mouseY, isHovering) => {
    const cx = w / 2;
    const cy = h / 2;
    const minDim = Math.min(w, h);

    const photoRadius  = minDim * 0.25;   // matches the 240px circle at 480 container
    const coreRadius   = photoRadius + 15; // thin shimmer ring just inside gap
    const baseRadius   = photoRadius + 43; // innermost segment ring — 43px gap from photo edge
    const RING_STEP    = minDim * 0.046;   // ~22px at 480px

    ctx.clearRect(0, 0, w, h);

    // ── Outer ambient haze ──────────────────────────────────
    const hazeAlpha = isHovering ? 0.055 : 0.025;
    const haze = ctx.createRadialGradient(cx, cy, baseRadius * 0.9, cx, cy, baseRadius * 1.7);
    haze.addColorStop(0, `rgba(232, 232, 232, ${hazeAlpha})`);
    haze.addColorStop(0.6, `rgba(180, 180, 180, ${hazeAlpha * 0.3})`);
    haze.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, w, h);

    // ── Core shimmer ring (closest to photo, just outside gap) ──
    // Slow-moving continuous arc with pulsing brightness
    const coreSteps = 48;
    for (let i = 0; i < coreSteps; i++) {
      const sa = (i / coreSteps) * Math.PI * 2 + t * 0.4;
      const ea = sa + (Math.PI * 2) / coreSteps + 0.015;
      const bright = 160 + Math.sin(t * 1.2 + i * 0.3) * 60;
      const alpha  = 0.12 + Math.sin(t * 1.8 + i * 0.4) * 0.07;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, sa, ea);
      ctx.strokeStyle = `rgba(${bright},${bright},${bright},${isHovering ? alpha + 0.08 : alpha})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // ── Segment rings (3 rings, each with clear gap between them) ──
    const ringConfigs = [
      { segments: 8,  gapRatio: 0.42, speed:  0.22, lineW: 2.2, alphaBase: 0.38 },
      { segments: 12, gapRatio: 0.38, speed: -0.30, lineW: 1.6, alphaBase: 0.28 },
      { segments: 16, gapRatio: 0.35, speed:  0.18, lineW: 1.1, alphaBase: 0.20 },
    ];

    for (let ring = 0; ring < ringConfigs.length; ring++) {
      const cfg = ringConfigs[ring];
      const ringRadius = baseRadius + ring * RING_STEP;
      const segAngle   = (Math.PI * 2) / cfg.segments;

      for (let i = 0; i < cfg.segments; i++) {
        const sa = t * cfg.speed + i * segAngle;
        const ea = sa + segAngle * (1 - cfg.gapRatio);

        // Pulsing wave across segments
        const wave    = Math.sin(t * 1.5 + i * 1.1 + ring * 0.8) * 0.22 + 0.78;
        const alpha   = wave * cfg.alphaBase * (isHovering ? 1.35 : 1.0);
        const bright  = 130 + Math.sin(t * 0.9 + i * 0.6) * 50;

        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, sa, ea);
        ctx.strokeStyle = `rgba(${bright},${bright},${bright},${alpha})`;
        ctx.lineWidth = cfg.lineW;
        ctx.lineCap   = 'round';
        ctx.stroke();
      }
    }

    // ── Void swirl — faint continuous outer ring ──────────────
    const outerRadius = baseRadius + 3 * RING_STEP + 10;
    const swirlSteps  = 36;
    for (let i = 0; i < swirlSteps; i++) {
      const sa    = (i / swirlSteps) * Math.PI * 2 - t * 0.12;
      const ea    = sa + (Math.PI * 2) / swirlSteps * 0.55;
      const alpha = 0.06 + Math.sin(t * 0.8 + i * 0.5) * 0.04;
      ctx.beginPath();
      ctx.arc(cx, cy, outerRadius, sa, ea);
      ctx.strokeStyle = `rgba(160,160,160,${isHovering ? alpha * 1.8 : alpha})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // ── Particles orbiting the baseRadius zone ─────────────────
    const numParticles = isHovering ? 20 : 12;
    for (let i = 0; i < numParticles; i++) {
      const angle  = t * (0.35 + i * 0.05) + (i * Math.PI * 2) / numParticles;
      const wobble = Math.sin(t * 3 + i * 1.4) * 6;
      const dist   = baseRadius + wobble + Math.sin(t * 1.5 + i) * 4;
      const px     = cx + Math.cos(angle) * dist;
      const py     = cy + Math.sin(angle) * dist;
      const size   = 0.9 + Math.sin(t * 3.5 + i) * 0.5;
      const pAlpha = 0.25 + Math.sin(t * 2 + i * 0.7) * 0.15;

      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,200,200,${pAlpha})`;
      ctx.fill();
    }

    // ── Diamond rune markers on outermost ring ─────────────────
    for (let i = 0; i < 5; i++) {
      const angle     = -t * 0.15 + (i * Math.PI * 2) / 5;
      const runeRadius = baseRadius + 2 * RING_STEP;
      const rx        = cx + Math.cos(angle) * runeRadius;
      const ry        = cy + Math.sin(angle) * runeRadius;
      const rAlpha    = 0.18 + Math.sin(t * 1.5 + i * 1.3) * 0.12;

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(angle + Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -3.5);
      ctx.lineTo(2.2, 0);
      ctx.lineTo(0, 3.5);
      ctx.lineTo(-2.2, 0);
      ctx.closePath();
      ctx.fillStyle = `rgba(190,190,190,${rAlpha})`;
      ctx.fill();
      ctx.restore();
    }

    // ── Mouse-reactive inner glow on hover ─────────────────────
    if (isHovering) {
      const mx = mouseX * w;
      const my = mouseY * h;
      const burst = ctx.createRadialGradient(mx, my, 0, mx, my, 60);
      burst.addColorStop(0, 'rgba(232,232,232,0.035)');
      burst.addColorStop(1, 'rgba(232,232,232,0)');
      ctx.fillStyle = burst;
      ctx.fillRect(0, 0, w, h);
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas    = canvasRef.current;
    const photo     = photoRef.current;
    if (!container || !canvas) return;

    // Resize canvas to match container with DPR
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr  = window.devicePixelRatio || 1;
      canvas.width  = rect.width  * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width  = rect.width  + 'px';
      canvas.style.height = rect.height + 'px';
      canvas.getContext('2d').scale(dpr, dpr);
    };
    resize();

    // ResizeObserver keeps canvas correct on mobile layout shifts
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener('resize', resize);

    const ctx    = canvas.getContext('2d');
    const TENSION  = 0.065;
    const FRICTION = 0.80;

    const animate = () => {
      const s = state.current;
      s.time += 0.011;

      // Idle gentle float
      if (!s.isDragging && !s.isHovering) {
        s.trx = Math.sin(s.time * 0.45) * 2.5;
        s.try = Math.cos(s.time * 0.38) * 2.5;
      }

      // Spring physics
      s.vrx += (s.trx - s.rx) * TENSION;
      s.vry += (s.try - s.ry) * TENSION;
      s.vrx *= FRICTION;
      s.vry *= FRICTION;
      s.rx  += s.vrx;
      s.ry  += s.vry;

      if (photo) {
        photo.style.transform = `rotateX(${s.rx}deg) rotateY(${s.ry}deg) translateZ(16px)`;
      }

      const rect = container.getBoundingClientRect();
      drawPortal(ctx, rect.width, rect.height, s.time, s.mouseX, s.mouseY, s.isHovering);

      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    // ── Event handlers ──────────────────────────────────────────
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top)  / rect.height;
      state.current.mouseX = x;
      state.current.mouseY = y;
      if (state.current.isDragging) {
        state.current.try = (e.clientX - state.current.startX) * 0.22;
        state.current.trx = -(e.clientY - state.current.startY) * 0.22;
      } else if (state.current.isHovering) {
        state.current.try = (x - 0.5) * 18;
        state.current.trx = -(y - 0.5) * 18;
      }
    };
    const onEnter = () => { state.current.isHovering = true; };
    const onLeave = () => {
      state.current.isHovering = false;
      if (!state.current.isDragging) { state.current.trx = 0; state.current.try = 0; }
    };
    const onDown = (e) => {
      state.current.isDragging = true;
      state.current.startX = e.clientX;
      state.current.startY = e.clientY;
      container.style.cursor = 'grabbing';
    };
    const onUp = () => { state.current.isDragging = false; container.style.cursor = 'grab'; };

    const onTouchStart = (e) => {
      const t = e.touches[0];
      state.current.isDragging = true;
      state.current.isHovering = true;
      state.current.startX = t.clientX;
      state.current.startY = t.clientY;
    };
    const onTouchMove = (e) => {
      const t    = e.touches[0];
      const rect = container.getBoundingClientRect();
      state.current.mouseX = (t.clientX - rect.left) / rect.width;
      state.current.mouseY = (t.clientY - rect.top)  / rect.height;
      if (state.current.isDragging) {
        state.current.try = (t.clientX - state.current.startX) * 0.22;
        state.current.trx = -(t.clientY - state.current.startY) * 0.22;
      }
    };
    const onTouchEnd = () => {
      state.current.isDragging = false;
      state.current.isHovering = false;
      state.current.trx = 0;
      state.current.try = 0;
    };

    container.addEventListener('mousemove',  onMouseMove);
    container.addEventListener('mouseenter', onEnter);
    container.addEventListener('mouseleave', onLeave);
    container.addEventListener('mousedown',  onDown);
    window.addEventListener('mouseup',       onUp);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove',  onTouchMove,  { passive: true });
    container.addEventListener('touchend',   onTouchEnd);

    return () => {
      container.removeEventListener('mousemove',  onMouseMove);
      container.removeEventListener('mouseenter', onEnter);
      container.removeEventListener('mouseleave', onLeave);
      container.removeEventListener('mousedown',  onDown);
      window.removeEventListener('mouseup',       onUp);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove',  onTouchMove);
      container.removeEventListener('touchend',   onTouchEnd);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf.current);
    };
  }, [drawPortal]);

  return (
    <div ref={containerRef} className="portal-container">
      {/* Canvas — full portal ring animation */}
      <canvas ref={canvasRef} className="portal-canvas" />

      {/* Photo circle */}
      <div ref={photoRef} className="portal-photo-wrap">
        <Image
          src="/rishi.jpg"
          alt="Rishi Padala"
          fill
          sizes="(max-width: 768px) 140px, (max-width: 1024px) 200px, 240px"
          className="portal-photo-img"
          draggable={false}
          priority
        />
        <div className="portal-photo-sheen" />
      </div>

      {/* Label */}
      <div className="portal-name">
        <span>Software Engineer</span>
      </div>
    </div>
  );
}
