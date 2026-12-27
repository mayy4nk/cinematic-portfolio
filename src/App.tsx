import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { PORTFOLIO_CONFIG } from './config';

export function App() {
  const [loading, setLoading] = useState(true);
  const [loaderGone, setLoaderGone] = useState(false);
  const [scrollScrimOpacity, setScrollScrimOpacity] = useState(0);

  // Brief cinematic loading screen (skipped immediately on reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLoading(false);
      setLoaderGone(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => setLoading(false), 720);
    const removeTimer = window.setTimeout(() => setLoaderGone(true), 1200);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  // Smoothly darken fixed background video scrim as the user scrolls past the hero
  useEffect(() => {
    let rafId = 0;
    const updateScrim = () => {
      const vh = Math.max(window.innerHeight, 1);
      const ratio = Math.min(1, Math.max(0, (window.scrollY - vh * 0.12) / (vh * 0.72)));
      setScrollScrimOpacity(Number((ratio * 0.92).toFixed(3)));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateScrim);
    };

    updateScrim();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full text-white">
      {/* Subtle film-grain atmosphere layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[3] film-grain opacity-30"
      />

      {/* Minimal cinematic entrance loader */}
      {!loaderGone && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#070709] transition-opacity duration-500 ${
            loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-heading text-[24px] sm:text-[28px] tracking-[-0.025em] text-white">
              {PORTFOLIO_CONFIG.identity.logoLabel}
            </span>
            <span className="text-[28px] text-white/90">
              {PORTFOLIO_CONFIG.identity.logoSymbol}
            </span>
          </div>
          <div className="mt-5 h-[1px] w-40 overflow-hidden bg-white/15">
            <div className="h-full w-full bg-white animate-loader-line" />
          </div>
        </div>
      )}

      <Navbar />

      <main>
        <Hero scrollScrimOpacity={scrollScrimOpacity} />
        <Projects />
        <Services />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
