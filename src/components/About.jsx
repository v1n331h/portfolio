import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import GlitchText from './GlitchText';
import { skillGroups as skills } from '../data/skills';

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const decorY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      {/* Section label */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--color-glitch-cyan)',
          marginBottom: '2vh',
          marginLeft: '15vw',
        }}
      >
        {'< ABOUT_SYSTEM />'}
      </div>

      {/* Title — offset right */}
      <div style={{ marginLeft: '15vw', marginBottom: '8vh' }}>
        <GlitchText as="h2" className="text-fluid-section" intensity={3}>
          About
        </GlitchText>
      </div>

      {/* Content grid — asymmetric 2-column */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
          gap: '8vw',
          paddingLeft: '8vw',
          paddingRight: 'var(--space-gutter)',
        }}
      >
        {/* Left — Bio */}
        <motion.div variants={itemVariants}>
          <p
            className="text-fluid-body"
            style={{
              maxWidth: '50ch',
              color: 'var(--color-paper)',
              opacity: 0.8,
              lineHeight: 1.8,
              marginBottom: '4vh',
            }}
          >
            I engineer intelligent systems at the intersection of{' '}
            <span style={{ color: 'var(--color-gwen)', fontWeight: 700 }}>
              artificial intelligence
            </span>{' '}
            and{' '}
            <span style={{ color: 'var(--color-glitch-cyan)', fontWeight: 700 }}>
              cloud infrastructure
            </span>
            . Currently pursuing my degree in AI & Cloud Engineering, I focus on
            building autonomous agents, scalable ML pipelines, and the
            infrastructure that powers them.
          </p>
          <p
            className="text-fluid-body"
            style={{
              maxWidth: '50ch',
              color: 'var(--color-paper)',
              opacity: 0.6,
              lineHeight: 1.8,
            }}
          >
            My approach: ship fast, measure everything, iterate with purpose.
            I believe the best engineering is invisible — users should feel
            magic, not machinery.
          </p>
        </motion.div>

        {/* Right — Skills */}
        <motion.div variants={itemVariants}>
          {skills.map((group) => (
            <div key={group.category} style={{ marginBottom: '4vh' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: group.accent,
                  marginBottom: '1.5vh',
                  paddingBottom: '0.5vh',
                  borderBottom: `1px solid color-mix(in srgb, ${group.accent} 20%, transparent)`,
                }}
              >
                {group.category}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="tag-pill"
                    style={{
                      borderColor: `color-mix(in srgb, ${group.accent} 30%, transparent)`,
                      color: group.accent,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative index */}
      <motion.div
        style={{
          position: 'absolute',
          right: '2vw',
          bottom: '5vh',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(6rem, 14vw, 18rem)',
          lineHeight: 0.8,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(58, 12, 163, 0.06)',
          userSelect: 'none',
          pointerEvents: 'none',
          y: decorY,
        }}
      >
        03
      </motion.div>

      {/* Responsive override for mobile stacking */}
      <style>{`
        @media (max-width: 768px) {
          #about > div:last-of-type {
            grid-template-columns: 1fr !important;
            padding-left: var(--space-gutter) !important;
          }
        }
      `}</style>
    </section>
  );
}
