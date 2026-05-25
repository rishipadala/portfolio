'use client';

import { useEffect, useRef } from 'react';

/* Single-element cursor — a clean ring that expands on hover.
   Uses mix-blend-mode: difference for natural inversion on any background.
   Lerp-based movement for that silky trailing feel. */

export default function Cursor() {
  const ref = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(max-width: 768px)').matches) return;

    const onMove = (e) => { target.current.x = e.clientX; target.current.y = e.clientY; };
    const onLeave = () => el.classList.add('is-hidden');
    const onEnter = () => el.classList.remove('is-hidden');

    function loop() {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      el.style.transform = `translate(${pos.current.x - 6}px, ${pos.current.y - 6}px)`;
      requestAnimationFrame(loop);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    requestAnimationFrame(loop);

    // Hover detection — use MutationObserver to catch dynamically added elements
    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach((e) => {
        e.addEventListener('mouseenter', () => el.classList.add('is-hover'));
        e.addEventListener('mouseleave', () => el.classList.remove('is-hover'));
      });
    };
    addHoverListeners();

    // Re-attach on DOM changes
    const mo = new MutationObserver(addHoverListeners);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      mo.disconnect();
    };
  }, []);

  return <div className="cur" ref={ref} />;
}
