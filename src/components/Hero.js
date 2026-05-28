'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MARQUEE_SKILLS = [
  { name: 'Java' },
  { name: 'Spring Boot' },
  { name: 'React' },
  { name: 'Next.js' },
  { name: 'Kafka' },
  { name: 'Redis' },
  { name: 'Docker' },
  { name: 'MongoDB' },
  { name: 'Spring Security' },
  { name: 'REST APIs' },
];

export default function Hero() {
  const headRef = useRef(null);
  const rowRef = useRef(null);
  const photoRef = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.15 });

    /* Word reveal */
    const words = headRef.current?.querySelectorAll('.hw > span');
    if (words) tl.to(words, { y: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' });

    /* Tag line fade in */
    if (tagRef.current) {
      tl.from(tagRef.current, { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' }, '-=0.6');
    }

    /* Body (desc + meta + buttons) */
    tl.from(rowRef.current, { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.3');

    /* Photo reveal */
    if (photoRef.current) {
      tl.from(photoRef.current, {
        clipPath: 'inset(100% 0 0 0)',
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      }, '-=1.0');
    }
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero__inner hero__inner--split">
        {/* ── Left: Text Content ── */}
        <div className="hero__content">
          <div className="hero__topline rv">
            <span className="hero__topline-dot" />
            Available for work In-Office & Remote — Mumbai/Hyderabad/Bangalore - India — 2026
          </div>

          <h1 className="hero__heading" ref={headRef}>
            <span className="hw"><span>Rishi</span></span>
            <span className="hw"><span>Padala.</span></span>
          </h1>

          <p className="hero__role" ref={tagRef}>
            Java Developer &amp; Backend Software Engineer.
            <br />
            <span className="hero__role-dim">
              Aspiring SWE. Final-year CE student. 3 live products shipped.
            </span>
          </p>

          <div className="hero__body" ref={rowRef}>
            <p className="hero__desc">
              I build production-grade backend systems with Java &amp; Spring Boot —
              REST APIs, message queues, caching, security. Currently seeking
              full-time Java Developer roles where I can contribute from day one.
            </p>

            <div className="hero__meta">
              <span className="hero__meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Mumbai, India
              </span>
              <span className="hero__meta-dot">·</span>
              <span className="hero__meta-item">Java Developer</span>
              <span className="hero__meta-dot">·</span>
              <span className="hero__meta-item">Open to Relocation</span>
            </div>

            <div className="hero__btns">
              <a href="#projects" className="b b--fill" data-hover onClick={(e) => {
                e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                <span>View My Work</span>
                <span className="b-arrow">→</span>
              </a>
              <a
                href="/Rishi_Padala_Resume_v2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="b b--out"
                data-hover
              >
                <span>Download CV</span>
              </a>
              <a href="#contact" className="b b--out" data-hover onClick={(e) => {
                e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                <span>Contact</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Right: Profile Photo ── */}
        <div className="hero__photo-wrap" ref={photoRef}>
          <div className="hero__photo" data-hover>
            <img src="/rishi.jpg" alt="Rishi Padala" className="hero__photo-img" />
            <div className="hero__photo-overlay" />
          </div>
          <div className="hero__photo-label">
            <span className="hero__photo-label-dot" />
            Rishi Padala — 2026
          </div>
        </div>
      </div>

      {/* ── Marquee ── */}
      <div className="marquee">
        <div className="marquee__track" data-hover>
          {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, i) => (
            <div className="marquee__capsule" key={i}>
              <span className="capsule__name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll" style={{ zIndex: 3 }}>
        <span className="hero__scroll-t">Scroll</span>
        <div className="hero__scroll-l" />
      </div>
    </section>
  );
}
