import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import GlitchText from './GlitchText';

/* ── Floating geometric shapes for depth ── */
function FloatingShape({ style, color, delay = 0 }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        ...style,
      }}
      animate={{
        y: [0, -25, 0],
        rotate: [0, 8, -4, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          border: `2px solid ${color}`,
          opacity: 0.25,
          borderRadius: '2px',
        }}
      />
    </motion.div>
  );
}

/* ── Status badge ── */
function StatusLine({ text, blinking = false }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'clamp(0.65rem, 1vw, 0.8rem)',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--color-glitch-cyan)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6em',
      }}
    >
      {blinking && (
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: 'var(--color-glitch-cyan)',
            display: 'inline-block',
          }}
        />
      )}
      {text}
    </div>
  );
}

export default function Hero() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), {
    stiffness: 100,
    damping: 30,
  });
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -80]), {
    stiffness: 100,
    damping: 30,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  /* Stagger animation variants */
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 60, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Floating geometric debris */}
      <FloatingShape
        style={{ top: '12vh', right: '8vw', width: '80px', height: '80px' }}
        color="var(--color-gwen)"
        delay={0}
      />
      <FloatingShape
        style={{ top: '65vh', right: '15vw', width: '50px', height: '50px' }}
        color="var(--color-glitch-cyan)"
        delay={1.5}
      />
      <FloatingShape
        style={{ bottom: '18vh', left: '12vw', width: '60px', height: '60px' }}
        color="var(--color-prowler)"
        delay={3}
      />
      <FloatingShape
        style={{ top: '25vh', left: '3vw', width: '35px', height: '35px' }}
        color="var(--color-miles)"
        delay={2}
      />

      {/* Vertical accent line */}
      <motion.div
        style={{
          position: 'absolute',
          left: '5vw',
          top: '8vh',
          width: '1px',
          height: '35vh',
          background: 'linear-gradient(180deg, var(--color-gwen), transparent)',
          opacity: 0.4,
          y: y2,
        }}
      />

      {/* Main content — asymmetric positioning */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          paddingLeft: 'var(--space-gutter)',
          paddingRight: 'var(--space-gutter)',
          paddingTop: '15vh',
          y: y1,
          opacity,
          scale,
        }}
      >
        {/* Status bar */}
        <motion.div variants={item} style={{ marginBottom: '3vh' }}>
          <StatusLine text="// SYSTEM.PORTFOLIO.INIT" blinking />
        </motion.div>

        {/* Name — massive fluid typography */}
        <motion.div variants={item}>
          <GlitchText
            as="h1"
            className="text-fluid-hero"
            intensity={4}
          >
            Vineeth
          </GlitchText>
        </motion.div>

        <motion.div
          variants={item}
          style={{ marginLeft: '12vw' }}
        >
          <GlitchText
            as="h1"
            className="text-fluid-hero"
            intensity={4}
          >
            <span style={{ color: 'var(--color-gwen)' }}>Menezes</span>
          </GlitchText>
        </motion.div>

        {/* Subtitle line — offset right */}
        <motion.div
          variants={item}
          style={{
            marginTop: '4vh',
            marginLeft: '8vw',
            maxWidth: '55ch',
          }}
        >
          <p className="text-fluid-sub" style={{ color: 'var(--color-paper)', opacity: 0.7 }}>
            AI &amp; Cloud Engineering
          </p>
        </motion.div>

        {/* Descriptor tags */}
        <motion.div
          variants={item}
          style={{
            display: 'flex',
            gap: '1vw',
            marginTop: '3vh',
            marginLeft: '8vw',
            flexWrap: 'wrap',
          }}
        >
          {['MACHINE LEARNING', 'CLOUD ARCHITECTURE', 'FULL-STACK', 'AI AGENTS'].map(
            (tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            )
          )}
        </motion.div>

        {/* Bottom status */}
        <motion.div
          variants={item}
          style={{
            position: 'absolute',
            bottom: '6vh',
            right: 'var(--space-gutter)',
          }}
        >
          <StatusLine text="SCROLL ↓ TO EXPLORE" />
        </motion.div>
      </motion.div>

      {/* Large decorative index number */}
      <motion.div
        style={{
          position: 'absolute',
          right: '3vw',
          top: '10vh',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(8rem, 20vw, 25rem)',
          lineHeight: 0.8,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255, 25, 115, 0.08)',
          userSelect: 'none',
          pointerEvents: 'none',
          y: y2,
        }}
      >
        01
      </motion.div>
    </section>
  );
}
