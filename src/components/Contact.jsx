import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GlitchText from './GlitchText';
import { person } from '../data/about';

const links = [
  { label: 'GitHub', href: person.github, icon: '↗' },
  { label: 'Email', href: `mailto:${person.email}`, icon: '→' },
  { label: 'LinkedIn', href: person.linkedin, icon: '→', todo: 'TODO(vineeth): Add LinkedIn URL' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        position: 'relative',
        minHeight: '60svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: 'var(--space-gutter)',
        paddingRight: 'var(--space-gutter)',
        paddingTop: 'var(--space-section)',
        paddingBottom: '10vh',
      }}
    >
      {/* Label */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--color-gwen)',
          marginBottom: '2vh',
          marginLeft: '5vw',
        }}
      >
        {'< ESTABLISH_CONNECTION />'}
      </div>

      {/* Title */}
      <div style={{ marginLeft: '5vw', marginBottom: '6vh' }}>
        <GlitchText as="h2" className="text-fluid-section" intensity={4}>
          Let&apos;s Build
        </GlitchText>
        <div style={{ marginLeft: '10vw', marginTop: '1vh' }}>
          <GlitchText as="h2" className="text-fluid-section" intensity={4}>
            <span style={{ color: 'var(--color-glitch-cyan)' }}>Together</span>
          </GlitchText>
        </div>
      </div>

      {/* Links */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        style={{
          marginLeft: '12vw',
          display: 'flex',
          flexDirection: 'column',
          gap: '2vh',
        }}
      >
        {links.map((link) => (
          <motion.a
            key={link.label}
            href={link.href || undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!link.href}
            onClick={(event) => {
              if (!link.href) event.preventDefault();
            }}
            variants={itemVariants}
            whileHover={{
              x: 12,
              transition: { duration: 0.2 },
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1.5vw',
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(1rem, 2vw, 1.5rem)',
              color: 'var(--color-paper)',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              opacity: 0.7,
              borderBottom: '1px solid rgba(255, 25, 115, 0.15)',
              paddingBottom: '1.5vh',
              maxWidth: 'fit-content',
              transition: 'opacity 0.2s ease, color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = 'var(--color-gwen)';
              e.currentTarget.style.borderBottomColor = 'var(--color-gwen)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.7';
              e.currentTarget.style.color = 'var(--color-paper)';
              e.currentTarget.style.borderBottomColor = 'rgba(255, 25, 115, 0.15)';
            }}
            data-cursor-hover
          >
            <span>{link.label}</span>
            <span style={{ fontSize: '0.8em' }}>{link.icon}</span>
            {link.todo && (
              <span style={{ fontSize: '0.55em', opacity: 0.55 }}>{link.todo}</span>
            )}
          </motion.a>
        ))}
      </motion.div>

      {/* Footer */}
      <div
        style={{
          marginTop: 'auto',
          paddingTop: '10vh',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '2vh',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-paper)',
            opacity: 0.3,
          }}
        >
          © {new Date().getFullYear()} Vineeth Menezes
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-paper)',
            opacity: 0.3,
          }}
        >
          Built with React + Framer Motion
        </div>
      </div>

      {/* Decorative index */}
      <div
        style={{
          position: 'absolute',
          left: '-1vw',
          top: '15vh',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(6rem, 14vw, 18rem)',
          lineHeight: 0.8,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(226, 11, 23, 0.05)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        04
      </div>
    </section>
  );
}
