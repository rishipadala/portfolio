'use client';

import { useEffect, useRef } from 'react';

/* Interactive Spotlight — a radial gradient glow that follows the mouse.
   This replaces the noisy Three.js particles with something atmospheric
   and clean. It feels like a torch illuminating a dark room. */

export default function Spotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const move = (e) => {
      el.style.setProperty('--mx', e.clientX + 'px');
      el.style.setProperty('--my', e.clientY + 'px');
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return <div className="spotlight" ref={ref} aria-hidden="true" />;
}
