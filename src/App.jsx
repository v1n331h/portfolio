import { Component, lazy, Suspense, useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { useScroll } from 'framer-motion';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import ContentSections from './components/ContentSections';

const ScrollScene = lazy(() => import('./components/ScrollScene'));

class ScrollSceneBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Scroll scene failed to render.', error);
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export default function App() {
  const lenisRef = useRef(null);
  const mainRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Spider-Verse background: halftone + noise */}
      <div className="spiderverse-bg" aria-hidden="true" />

      {/* Custom cursor */}
      <Cursor />

      <ScrollSceneBoundary>
        <Suspense fallback={null}>
          <ScrollScene scrollProgress={scrollYProgress} />
        </Suspense>
      </ScrollSceneBoundary>

      {/* Main content */}
      <main
        ref={mainRef}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <Hero />
        <About />
        <ContentSections />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
