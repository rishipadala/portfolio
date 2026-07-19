'use client';

import { useEffect, useRef } from 'react';

/* ── Animated counter ── */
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
   INFO STRIP — Quick key facts
   ═══════════════════════════════════════════════════════════════ */
const INFO_ITEMS = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Mumbai, India — Open to Relocation',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    label: 'B.E. Computer Engineering — AMRIT, Thane',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    label: 'Paper Published in IRJET — Vol.13, 2026',
  },
];

export default function About() {
  return (
    <section className="s" id="about">
      <div className="s__in">
        <span className="s__lbl rv">01 / About</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Backend engineer</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">who ships</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner"><em>real systems,</em></span></span>
          <br />
          <span className="hw"><span className="section__heading-word-inner">not tutorials.</span></span>
        </h2>

        {/* ── Info Strip ── */}
        <div className="about__info-strip rv">
          {INFO_ITEMS.map((item) => (
            <div className="about__info-item" key={item.label}>
              <span className="about__info-icon">{item.icon}</span>
              <span className="about__info-text">{item.label}</span>
            </div>
          ))}
        </div>

        {/* ── Editorial Bio ── */}
        <div className="about__editorial">
          <div className="about__bio rv">
            <p>
              I&apos;m <strong>Rishi Padala</strong> — a Java &amp; Spring Boot backend engineer
              who has been building <strong>production-grade, containerized, live-on-the-internet
              systems</strong> since my third year. Not toy projects. Not clones. Real products
              with real users.
            </p>

            <p>
              My stack is <strong>Java, Spring Boot, Kafka, Redis, MongoDB, Docker</strong> — with proper
              security (JWT &amp; OAuth2), async messaging, multi-layer caching, and Swagger-documented
              APIs. My flagship project, <strong>Intelli-Doc AI</strong>, is an event-driven
              multi-service platform that reduced API calls by{' '}
              <strong>60–70% via a 3-layer Redis caching system</strong>. It was{' '}
              <a
                href="https://www.irjet.net/archives/V13/i4/IRJET-V13I0415.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="about__link"
              >
                published in IRJET Vol.13, April 2026
              </a>{' '}
              and is live at{' '}
              <a
                href="https://intelli-docai.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="about__link"
              >
                intelli-docai.vercel.app
              </a>.
            </p>

            <p>
              I&apos;m looking for a <strong>Java Developer</strong> or{' '}
              <strong>Backend Software Engineer</strong> role where I can own systems end-to-end —
              architecture decisions, not just tickets.
            </p>
          </div>

          {/* ── Stats Column ── */}
          <div className="about__stats rv">
            <div className="st">
              <Counter value={3} />
              <span className="st__lbl">Live Deployed Products</span>
            </div>
            <div className="st">
              <Counter value={1} />
              <span className="st__lbl">Paper Published — IRJET Journal, 2026</span>
            </div>
            <div className="st">
              <Counter value={70} suffix="%" />
              <span className="st__lbl">API Call Reduction via Redis Cache</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
