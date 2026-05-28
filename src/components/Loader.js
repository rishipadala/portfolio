'use client';

import { useEffect, useRef, useState } from 'react';

/*  ═══════════════════════════════════════════════════════════════
    CINEMATIC LOADER
    Phase 1 — WELCOME   : "Welcome to my portfolio" fades in
    Phase 2 — REVEAL    : "Rishi Padala" chars stagger up
    Phase 3 — TAGLINE   : role tagline slides in
    Phase 4 — PROGRESS  : thin bar + number counts to 100
    Exit     — wipe-up  : panel slides off revealing the site
    ═══════════════════════════════════════════════════════════════ */

const NAME    = 'Rishi Padala';
const TAGLINE = 'Java Developer  ·  Backend Systems  ·  Spring Boot';

export default function Loader({ onFinish, exiting }) {
  const [pct,      setPct]      = useState(0);
  const [phase,    setPhase]    = useState(0); // 0=welcome 1=name 2=tagline 3=progress
  const canvasRef               = useRef(null);
  const rafRef                  = useRef(null);

  /* ─── Phase timeline ─── */
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  /* ─── Progress counter (starts after tagline) ─── */
  useEffect(() => {
    if (phase < 3) return;
    const dur   = 1600;
    const start = performance.now();
    const tick  = (now) => {
      const p = Math.min((now - start) / dur, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        onFinish();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, onFinish]);

  /* ─── Canvas rings ─── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx    = canvas.getContext('2d');
    let raf;
    let t = 0;

    const draw = () => {
      const { width: W, height: H } = canvas;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2;

      // Three concentric rings — rotating, dashed, breathing
      const rings = [
        { r: 110, dash: [4, 18], speed: 0.006,  width: 0.6,  alpha: 0.18 },
        { r:  78, dash: [2, 12], speed: -0.01,   width: 0.5,  alpha: 0.12 },
        { r:  46, dash: [1,  8], speed: 0.016,   width: 0.4,  alpha: 0.22 },
      ];

      rings.forEach(({ r, dash, speed, width, alpha }) => {
        const breathe = r + Math.sin(t * 1.2) * 4;
        ctx.save();
        ctx.strokeStyle = `rgba(160,170,255,${alpha + 0.06 * Math.sin(t * 0.8)})`;
        ctx.lineWidth   = width;
        ctx.setLineDash(dash);
        ctx.lineDashOffset = t * (speed * 120);
        ctx.beginPath();
        ctx.arc(cx, cy, breathe, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Central orb
      const orbR   = 14 + 3 * Math.sin(t * 2);
      const grad   = ctx.createRadialGradient(cx, cy, 0, cx, cy, orbR);
      grad.addColorStop(0,   'rgba(180,190,255,0.9)');
      grad.addColorStop(0.6, 'rgba(100,120,255,0.4)');
      grad.addColorStop(1,   'rgba(60,80,200,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Tick marks (12 o'clock style)
      for (let i = 0; i < 36; i++) {
        const angle  = (i / 36) * Math.PI * 2 + t * 0.02;
        const inner  = 122;
        const outer  = i % 3 === 0 ? 130 : 126;
        const a      = i % 3 === 0 ? 0.35 : 0.12;
        ctx.save();
        ctx.strokeStyle = `rgba(140,150,255,${a})`;
        ctx.lineWidth   = i % 3 === 0 ? 0.8 : 0.4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
        ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
        ctx.stroke();
        ctx.restore();
      }

      t += 0.016;
      raf = requestAnimationFrame(draw);
    };

    // Resize canvas to its CSS size
    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const chars = NAME.split('');

  return (
    <div className={`ldr ${exiting ? 'ldr--exit' : ''}`}>

      {/* Background grid */}
      <div className="ldr__grid" aria-hidden="true" />

      {/* Canvas rings */}
      <div className="ldr__orb-wrap" aria-hidden="true">
        <canvas ref={canvasRef} className="ldr__canvas" />
      </div>

      {/* Welcome line */}
      <p className={`ldr__welcome ${phase >= 0 ? 'ldr__welcome--in' : ''}`}>
        Welcome to my portfolio
      </p>

      {/* Name — char by char stagger */}
      <h1 className="ldr__name" aria-label={NAME}>
        {chars.map((ch, i) => (
          <span
            key={i}
            className={`ldr__char ${phase >= 1 ? 'ldr__char--in' : ''}`}
            style={{ transitionDelay: phase >= 1 ? `${i * 42}ms` : '0ms' }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </h1>

      {/* Tagline */}
      <p className={`ldr__tagline ${phase >= 2 ? 'ldr__tagline--in' : ''}`}>
        {TAGLINE}
      </p>

      {/* Progress */}
      <div className={`ldr__progress-wrap ${phase >= 3 ? 'ldr__progress-wrap--in' : ''}`}>
        <div className="ldr__bar-track">
          <div className="ldr__bar-fill" style={{ width: pct + '%' }} />
          <div className="ldr__bar-glow" style={{ left: pct + '%' }} />
        </div>
        <span className="ldr__pct">{String(pct).padStart(3, '0')}</span>
      </div>

    </div>
  );
}
