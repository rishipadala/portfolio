'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        const start = performance.now();
        const dur = 1400;
        (function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(value * eased)).padStart(2, '0') + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(start);
        obs.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, suffix]);

  return <span className="st__num" ref={ref}>00{suffix}</span>;
}

/* ═══════════════════════════════════════════════════════════════
   3D INTERACTIVE PHOTO CARD
   Tilt follows mouse, dynamic light reflection, depth shadow
   ═══════════════════════════════════════════════════════════════ */
function PhotoCard3D() {
  const cardRef   = useRef(null);
  const frameRef  = useRef(null);
  const state     = useRef({ rx: 0, ry: 0, lx: 50, ly: 50, active: false });
  const current   = useRef({ rx: 0, ry: 0, lx: 50, ly: 50 });

  const handleMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;   // 0 → 1
    const y = (e.clientY - rect.top)  / rect.height;  // 0 → 1
    const cx = x - 0.5;  // -0.5 → 0.5
    const cy = y - 0.5;

    state.current.ry =  cx * 28;   // Y-axis rotation (left/right tilt)
    state.current.rx = -cy * 22;   // X-axis rotation (up/down tilt)
    state.current.lx =  x * 100;   // Light X position
    state.current.ly =  y * 100;   // Light Y position
    state.current.active = true;
  }, []);

  const handleLeave = useCallback(() => {
    state.current.rx = 0;
    state.current.ry = 0;
    state.current.lx = 50;
    state.current.ly = 50;
    state.current.active = false;
  }, []);

  /* Render loop — smooth spring lerp */
  useEffect(() => {
    let raf;
    const cur = current.current;
    const tgt = state.current;

    function loop() {
      const speed = tgt.active ? 0.12 : 0.06;
      cur.rx += (tgt.rx - cur.rx) * speed;
      cur.ry += (tgt.ry - cur.ry) * speed;
      cur.lx += (tgt.lx - cur.lx) * speed;
      cur.ly += (tgt.ly - cur.ly) * speed;

      const card = cardRef.current;
      if (card) {
        card.style.transform =
          `perspective(800px) rotateX(${cur.rx}deg) rotateY(${cur.ry}deg) scale3d(${tgt.active ? 1.02 : 1}, ${tgt.active ? 1.02 : 1}, 1)`;

        /* Dynamic light reflection */
        const glare = card.querySelector('.card3d__glare');
        if (glare) {
          glare.style.background =
            `radial-gradient(circle at ${cur.lx}% ${cur.ly}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)`;
          glare.style.opacity = tgt.active ? '1' : '0';
        }

        /* Depth shadow */
        const sx = -cur.ry * 0.8;
        const sy =  cur.rx * 0.8;
        card.style.boxShadow =
          `${sx}px ${sy}px 30px rgba(0,0,0,0.45), 0 0 80px rgba(0,0,0,0.15)`;
      }
      raf = requestAnimationFrame(loop);
    }
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="card3d"
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-hover
    >
      {/* Glare / light reflection layer */}
      <div className="card3d__glare" />

      {/* Photo */}
      <img src="/rishi.jpg" alt="Rishi Padala" className="card3d__img" />

      {/* Label — floats above in 3D */}
      <div className="card3d__label">RISHI PADALA / 2026</div>

      {/* Edge highlight */}
      <div className="card3d__edge" />
    </div>
  );
}

export default function About() {
  return (
    <section className="s" id="about">
      <div className="s__in">
        <span className="s__lbl rv">01 / About</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Who</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">I Am.</span></span>
        </h2>

        <div className="about__grid">
          <PhotoCard3D />

          <div className="about__text rv">
            <p>
              I&apos;m a final-year Computer Engineering student at Atma Malik Institute of Technology,
              building <strong>production-grade systems </strong> since my third year. I don&apos;t just
              learn frameworks — <em>I ship products.</em>
            </p>
            <p>
              My flagship project, <strong>Intelli-Doc AI</strong>, is a multi-service agentic platform
              integrating Spring Boot, Kafka, Redis, and a Python AI engine — live on Vercel, and
              <a 
                href="https://www.irjet.net/archives/V13/i4/IRJET-V13I0415.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '4px' }}
              >
                <strong> published in IRJET Vol.13, April 2026.</strong>
              </a>
            </p>
            <p>
              I work across the full stack — Java backends, React/Next.js frontends, cloud deployments,
              and AI integrations. My stack is <strong>intentional, not accidental.</strong>
            </p>
            <p>
              Currently seeking full-time roles as a <strong>Java Developer</strong> or{' '}
              <strong>Software Engineer</strong>. I&apos;m ready to contribute from day one.
            </p>
          </div>

          <div className="about__stats">
            <div className="st rv">
              <Counter value={3} />
              <span className="st__lbl">Live Deployed Applications</span>
            </div>
            <div className="st rv">
              <Counter value={1} />
              <span className="st__lbl">Research Paper Published — IRJET 2026</span>
            </div>
            <div className="st rv">
              <Counter value={8} suffix="+" />
              <span className="st__lbl">Months Active Full-Stack Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

