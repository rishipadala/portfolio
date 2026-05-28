'use client';

import { useEffect, useRef } from 'react';

/* ── Animated counter (kept from original) ── */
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
    label: 'Mumbai, India',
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
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    label: 'Seeking: Java Developer / Software Engineer',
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
    label: 'Published Researcher — IRJET 2026',
  },
];

export default function About() {
  return (
    <section className="s" id="about">
      <div className="s__in">
        <span className="s__lbl rv">01 / About</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Final-year engineer</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">who ships</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner"><em>production-code,</em></span></span>
          <br />
          <span className="hw"><span className="section__heading-word-inner">not just</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">assignments.</span></span>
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
              I&apos;m <strong>Rishi Padala</strong>, a final-year Computer Engineering student at
              Atma Malik Institute of Technology and Research, Thane. I&apos;ve been building{' '}
              <strong>production-grade backend systems</strong> since my third year — not tutorial
              projects, but <em>deployed, containerized, live-on-the-internet applications</em> that
              real users interact with. My primary domain is <strong>Java and Spring Boot</strong>.
            </p>

            <p>
              My core strength is <strong>Java and Spring Boot</strong>. I architect backend systems
              with proper security (JWT &amp; OAuth2), message queues (Kafka), caching layers (Redis with
              SHA-256 hashing), and RESTful APIs documented with Swagger/OpenAPI 3.0. For frontends,
              I leverage <strong>AI-assisted development</strong> (React, Next.js) — the UI gets
              built, the backend architecture is all mine.
            </p>

            <p>
              My flagship project, <strong>Intelli-Doc AI</strong>, is an agentic AI-powered code
              documentation platform. The backend is a{' '}
              <strong>multi-service, event-driven system</strong> with Spring Boot, a Python
              FastAPI AI microservice using Google Gemini 2.5 Flash, and a 3-layer Redis caching
              system that reduced API calls by 60-70%. This project was{' '}
              <a
                href="https://www.irjet.net/archives/V13/i4/IRJET-V13I0415.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="about__link"
              >
                published in IRJET Vol.13, April 2026
              </a>
              , and it&apos;s live at{' '}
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
              Beyond Intelli-Doc, I&apos;ve built <strong>MyJournalApp</strong> — a secure,
              multi-user journaling REST API with MongoDB, Redis caching, Kafka-powered async
              email processing, and Docker containerization deployed on Render. I also built the
              backend for{' '}
              <strong>Spicy Symphony</strong>, a restaurant platform with Spring Boot APIs,
              MongoDB Atlas, and Twilio SMS/email notifications. The stack is always backend-first.
            </p>

            <p>
              I use AI tools (Claude, Cursor AI) to accelerate UI work — I&apos;m honest about that.
              My value is in the <strong>backend architecture and system design</strong>: knowing
              when to use Kafka vs. a simple queue, why Redis needs SHA-256 hashing, how to
              structure a multi-agent AI microservice. I&apos;m looking for a{' '}
              <strong>Java Developer</strong> or <strong>Backend Software Engineer</strong> role
              where I can own systems, not just tickets.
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
              <span className="st__lbl">Research Paper Published — IRJET 2026</span>
            </div>
            <div className="st">
              <Counter value={8} suffix="+" />
              <span className="st__lbl">Months Active Backend Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
