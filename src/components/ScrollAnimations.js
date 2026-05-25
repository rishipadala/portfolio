'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Connect Lenis to ScrollTrigger
    const t = setTimeout(() => {
      if (window.__lenis) {
        window.__lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => window.__lenis?.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }
    }, 150);

    // ── Section heading word reveals ──
    document.querySelectorAll('.section__heading-word-inner').forEach((w) => {
      gsap.to(w, {
        y: 0, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: w.closest('.s__h, .contact__h'), start: 'top 85%', toggleActions: 'play none none none' },
      });
    });

    // ── Reveal-up elements ──
    document.querySelectorAll('.rv').forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
      });
    });

    // ── Stagger groups (skill pills, cert cards) ──
    document.querySelectorAll('.stagger-group').forEach((group) => {
      const items = group.querySelectorAll('.stagger-item');
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 88%', toggleActions: 'play none none none' },
      });
    });

    // ── Nav scroll state ──
    ScrollTrigger.create({
      trigger: document.body, start: 'top -64px',
      onEnter: () => document.getElementById('nav')?.classList.add('scrolled'),
      onLeaveBack: () => document.getElementById('nav')?.classList.remove('scrolled'),
    });

    // ── Active nav tracking ──
    ['about', 'stack', 'projects', 'credentials', 'contact'].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec, start: 'top center', end: 'bottom center',
        onEnter: () => setActive(id), onEnterBack: () => setActive(id),
      });
    });

    function setActive(id) {
      document.querySelectorAll('[data-nav-link]').forEach((l) => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + id);
      });
    }

    return () => { clearTimeout(t); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return null;
}
