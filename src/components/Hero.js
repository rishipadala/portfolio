'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Hero3D from './Hero3D';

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
  const divRef = useRef(null);
  const rowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.15 });
    const words = headRef.current?.querySelectorAll('.hw > span');
    if (words) tl.to(words, { y: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' });
    tl.from(divRef.current, { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, '-=0.5');
    tl.from(rowRef.current, { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.3');
  }, []);

  return (
    <section className="hero" id="hero">
      <Hero3D />

      <div className="hero__inner">
        <div className="hero__topline rv">
          <span className="hero__topline-dot" />
          Available for work In-Office & Remote — Mumbai/Hyderabad/Bangalore - India — 2026
        </div>

        <h1 className="hero__heading" ref={headRef}>
          <span className="hw"><span>Building</span></span>
          <span className="hw"><span>Systems</span></span>
          <br />
          <span className="hw"><span><em>That</em></span></span>{' '}
          <span className="hw"><span>Scale.</span></span>
        </h1>

        <div className="hero__divider" ref={divRef} />

        <div className="hero__row" ref={rowRef}>
          <p className="hero__desc">
            Java Developer &amp; Full-Stack Software Engineer. <br /> Final-year CE student.
            3 live deployed products.
          </p>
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
