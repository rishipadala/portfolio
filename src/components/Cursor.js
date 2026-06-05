'use client';

import { useEffect, useRef } from 'react';

/*
  Comet-trail cursor.

  Main dot (6px): tracks 1:1 — written directly in mousemove.
  4 trail ghosts: each follows the one in front with a staggered lerp,
  creating a fluid organic tail. Decreasing size + opacity.

  Hover state: trail fades, dot morphs to a 44px frosted ring.
  Mobile: hidden entirely (detected via hover media query).
*/

const TRAIL = [
  { lerp: 0.35, size: 4.5, opacity: 0.45 },
  { lerp: 0.22, size: 3.5, opacity: 0.30 },
  { lerp: 0.14, size: 2.5, opacity: 0.18 },
  { lerp: 0.09, size: 1.5, opacity: 0.08 },
];

export default function Cursor() {
  const dotRef    = useRef(null);
  const trailRefs = useRef([]);
  const mouse     = useRef({ x: -100, y: -100 });
  const positions = useRef(TRAIL.map(() => ({ x: -100, y: -100 })));
  const raf       = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || window.matchMedia('(hover: none)').matches) return;

    const els = trailRefs.current.filter(Boolean);

    /* ── Direct mouse tracking (zero lag) ── */
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    /* ── Visibility ── */
    const onLeave = () => {
      dot.style.opacity = '0';
      els.forEach(el => { el.style.opacity = '0'; });
    };
    const onEnter = () => {
      dot.style.opacity = '';
      els.forEach((el, i) => { el.style.opacity = String(TRAIL[i].opacity); });
    };

    /* ── Hover detection ── */
    const attachHover = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', () => {
          dot.classList.add('cur--hover');
          els.forEach(t => t.classList.add('ctrail--hide'));
        });
        el.addEventListener('mouseleave', () => {
          dot.classList.remove('cur--hover');
          els.forEach(t => t.classList.remove('ctrail--hide'));
        });
      });
    };
    attachHover();
    const mo = new MutationObserver(attachHover);
    mo.observe(document.body, { childList: true, subtree: true });

    /* ── Trail animation loop ── */
    const loop = () => {
      for (let i = 0; i < TRAIL.length; i++) {
        const tp = positions.current[i];
        const prev = i === 0 ? mouse.current : positions.current[i - 1];
        tp.x += (prev.x - tp.x) * TRAIL[i].lerp;
        tp.y += (prev.y - tp.y) * TRAIL[i].lerp;

        if (els[i]) {
          const half = TRAIL[i].size / 2;
          els[i].style.transform = `translate(${tp.x - half}px, ${tp.y - half}px)`;
        }
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(raf.current);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div className="cur" ref={dotRef} aria-hidden="true" />
      {/* Trail ghosts */}
      {TRAIL.map((t, i) => (
        <div
          key={i}
          className="ctrail"
          ref={el => { trailRefs.current[i] = el; }}
          style={{ width: t.size, height: t.size, opacity: t.opacity }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
