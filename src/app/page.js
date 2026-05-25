'use client';

import { useState, useEffect } from 'react';
import Loader from '@/components/Loader';
import Cursor from '@/components/Cursor';
import Spotlight from '@/components/Spotlight';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stack from '@/components/Stack';
import Projects from '@/components/Projects';
import Credentials from '@/components/Credentials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollAnimations from '@/components/ScrollAnimations';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = done ? '' : 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [done]);

  return (
    <>
      {!done && (
        <Loader onFinish={() => { setLoaded(true); setTimeout(() => setDone(true), 800); }} exiting={loaded} />
      )}

      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Spotlight />

      {done && <SmoothScroll />}
      {done && <ScrollAnimations />}

      <div style={{ visibility: done ? 'visible' : 'hidden' }}>
        <Navigation />
        <main>
          <Hero />
          <About />
          <Stack />
          <Projects />
          <Credentials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
