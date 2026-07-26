'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroPortrait() {
  const containerRef = useRef(null);
  const frameRef = useRef(null);
  const beamRef = useRef(null);
  const raf = useRef(null);

  const state = useRef({
    rx: 0, ry: 0,         // current rotation
    trx: 0, try: 0,       // target rotation
    vrx: 0, vry: 0,       // velocity
    mouseX: 0.5, mouseY: 0.5,
    isHovering: false,
    time: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    const beam = beamRef.current;
    if (!container || !frame) return;

    const TENSION = 0.055;
    const FRICTION = 0.82;

    // ── Animation loop ──
    const animate = () => {
      const s = state.current;
      s.time += 0.012;

      // Idle gentle float
      if (!s.isHovering) {
        s.trx = Math.sin(s.time * 0.4) * 2.5;
        s.try = Math.cos(s.time * 0.35) * 2.5;
      }

      // Spring physics
      s.vrx += (s.trx - s.rx) * TENSION;
      s.vry += (s.try - s.ry) * TENSION;
      s.vrx *= FRICTION;
      s.vry *= FRICTION;
      s.rx += s.vrx;
      s.ry += s.vry;

      // Apply tilt to frame
      frame.style.transform =
        `perspective(800px) rotateX(${-s.rx}deg) rotateY(${s.ry}deg) scale(${s.isHovering ? 1.02 : 1})`;

      // Light beam position based on mouse
      if (beam) {
        const angle = Math.atan2(s.mouseY - 0.5, s.mouseX - 0.5);
        const deg = (angle * 180) / Math.PI;
        beam.style.setProperty('--beam-angle', `${deg + 90}deg`);
        beam.style.opacity = s.isHovering ? '1' : '0';
      }

      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    // ── Event handlers ──
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      state.current.mouseX = x;
      state.current.mouseY = y;

      if (state.current.isHovering) {
        state.current.try = (x - 0.5) * 20;
        state.current.trx = (y - 0.5) * 20;
      }
    };

    const onEnter = () => { state.current.isHovering = true; };
    const onLeave = () => {
      state.current.isHovering = false;
      state.current.trx = 0;
      state.current.try = 0;
    };

    // Touch support
    const onTouchStart = (e) => {
      const t = e.touches[0];
      state.current.isHovering = true;
      const rect = container.getBoundingClientRect();
      state.current.mouseX = (t.clientX - rect.left) / rect.width;
      state.current.mouseY = (t.clientY - rect.top) / rect.height;
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      const rect = container.getBoundingClientRect();
      const x = (t.clientX - rect.left) / rect.width;
      const y = (t.clientY - rect.top) / rect.height;
      state.current.mouseX = x;
      state.current.mouseY = y;
      state.current.try = (x - 0.5) * 20;
      state.current.trx = (y - 0.5) * 20;
    };
    const onTouchEnd = () => {
      state.current.isHovering = false;
      state.current.trx = 0;
      state.current.try = 0;
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseenter', onEnter);
    container.addEventListener('mouseleave', onLeave);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd);

    return () => {
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseenter', onEnter);
      container.removeEventListener('mouseleave', onLeave);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-portrait" data-hover>
      {/* Glass frame with photo */}
      <div ref={frameRef} className="hero-portrait__frame">
        {/* Light beam overlay */}
        <div ref={beamRef} className="hero-portrait__beam" />

        {/* Gradient border glow */}
        <div className="hero-portrait__border-glow" />

        {/* Photo */}
        <div className="hero-portrait__photo">
          <Image
            src="/rishi.png"
            alt="Rishi Padala"
            fill
            sizes="(max-width: 768px) 300px, (max-width: 1024px) 400px, 500px"
            quality={100}
            className="hero-portrait__img"
            draggable={false}
            priority
          />
          {/* Cinematic vignette overlay */}
          <div className="hero-portrait__vignette" />
        </div>

        {/* Glass sheen */}
        <div className="hero-portrait__sheen" />
      </div>

      {/* Status badge */}
      <div className="hero-portrait__badge">
        <span className="hero-portrait__badge-dot" />
        <span>Available for work</span>
      </div>
    </div>
  );
}

