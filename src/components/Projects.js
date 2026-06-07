'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const DATA = [
  {
    n: '01', name: 'Intelli-Doc AI',
    desc: 'AI-Powered Agentic Code Documentation Platform',
    tags: ['Next.js', 'Spring Boot', 'Python', 'Kafka', 'Redis', 'OAuth2', 'Gemini 2.5'],
    url: 'https://intelli-docai.vercel.app', published: true,
  },
  {
    n: '02', name: 'MyJournalApp',
    desc: 'Secure Multi-User Journaling REST API Platform',
    tags: ['Spring Boot', 'MongoDB', 'Redis', 'Kafka', 'JWT', 'Docker', 'Swagger'],
    url: 'https://github.com/rishipadala/MyJournalApp',
  },
  {
    n: '03', name: 'Spicy Symphony',
    desc: 'Authentic Indian Restaurant Website — Spring Boot + MongoDB + Twilio',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Spring Boot', 'MongoDB', 'Twilio'],
    url: 'https://github.com/rishipadala/Spicy-Symphony',
  },
];

function Row({ p, setHovered }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(max-width: 768px)').matches) return;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 4;
      const y = ((r.height / 2 - (e.clientY - r.top)) / r.height) * 3;
      el.style.transform = `translateX(8px) perspective(800px) rotateX(${y}deg) rotateY(${x}deg)`;
    };
    const leave = () => { el.style.transform = ''; };

    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); };
  }, []);

  return (
    <a href={p.url} target={p.url !== '#' ? '_blank' : undefined} rel="noopener noreferrer"
      className="pr rv" ref={ref} data-hover
      onMouseEnter={() => setHovered(p)}
      onMouseLeave={() => setHovered(null)}>
      {p.published && <span className="pr__badge">Published — IRJET 2026</span>}
      <span className="pr__n">{p.n}</span>
      <div className="pr__info">
        <h3 className="pr__name">{p.name}</h3>
        <p className="pr__desc">{p.desc}</p>
      </div>
      <div className="pr__tags">
        {p.tags.map((t) => <span className="pr__tag" key={t}>{t}</span>)}
      </div>
      <span className="pr__arr">→</span>
    </a>
  );
}

export default function Projects() {
  const [hovered, setHovered] = useState(null);
  const previewRef = useRef(null);

  useEffect(() => {
    const movePreview = (e) => {
      if (previewRef.current) {
        gsap.to(previewRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.8,
          ease: 'power3.out',
        });
      }
    };
    window.addEventListener('mousemove', movePreview);
    return () => window.removeEventListener('mousemove', movePreview);
  }, []);

  return (
    <section className="s" id="projects">
      <div ref={previewRef} className={`pr__preview ${hovered ? 'is-active' : ''}`}>
        <span className="pr__preview-name">{hovered?.name}</span>
      </div>

      <div className="s__in">
        <span className="s__lbl rv">03 / Projects</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Selected</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">Projects.</span></span>
        </h2>
        <div>
          {DATA.map((p) => <Row key={p.n} p={p} setHovered={setHovered} />)}
        </div>
      </div>
    </section>
  );
}
