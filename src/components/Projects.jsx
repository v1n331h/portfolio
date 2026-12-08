import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from 'framer-motion';
import GlitchText from './GlitchText';
import { projects } from '../data/projects';

/* ══════════════════════════════════════════════════════
   SINGLE PROJECT CARD
   ══════════════════════════════════════════════════════ */
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const isInView = useInView(cardRef, { once: true, margin: '-80px' });

  /* Asymmetric offsets: alternate cards left/right */
  const isEven = index % 2 === 0;
  const marginLeft = isEven ? '3vw' : '18vw';
  const marginRight = isEven ? '18vw' : '3vw';

  /* Overlapping: negative margin to create collage feel */
  const marginTop = index === 0 ? '0' : '-4vh';

  return (
    <motion.article
      ref={cardRef}
      className="project-card scan-lines"
      initial={{ opacity: 0, y: 80, rotateX: 4 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: {
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1,
              },
            }
          : {}
      }
      style={{
        marginLeft,
        marginRight,
        marginTop,
        padding: 'clamp(2rem, 4vw, 4rem)',
        position: 'relative',
      }}
      data-cursor-hover
    >
      {/* Featured badge */}
      {project.featured && (
        <div
          style={{
            position: 'absolute',
            top: 'clamp(1rem, 2vw, 2rem)',
            right: 'clamp(1rem, 2vw, 2rem)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-ink)',
            background: project.accent,
            padding: '0.3em 0.8em',
            borderRadius: '1px',
          }}
        >
          ★ Featured
        </div>
      )}

      {/* Index number */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: project.accent,
          letterSpacing: '0.1em',
          marginBottom: '1.5vh',
          opacity: 0.7,
        }}
      >
        {`// PROJECT_0${index + 1}`}
      </div>

      {/* Title */}
      <GlitchText
        as="h3"
        className="text-fluid-section"
        intensity={3}
      >
        <span style={{ color: project.accent }}>{project.title}</span>
      </GlitchText>

      {/* Subtitle */}
      <p
        className="text-fluid-sub"
        style={{
          color: 'var(--color-paper)',
          opacity: 0.5,
          marginTop: '0.5vh',
          marginBottom: '2vh',
        }}
      >
        {project.subtitle}
      </p>

      {/* Description */}
      <p
        className="text-fluid-body"
        style={{
          maxWidth: '55ch',
          color: 'var(--color-paper)',
          opacity: 0.7,
          marginBottom: '3vh',
        }}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="tag-pill"
            style={{
              borderColor: `color-mix(in srgb, ${project.accent} 40%, transparent)`,
              color: project.accent,
              background: `color-mix(in srgb, ${project.accent} 5%, transparent)`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ overflow: 'hidden' }}
        id={`case-study-${project.id}`}
      >
        <ul className="project-highlights">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        {(project.github || project.deployed) && (
          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">Source ↗</a>
            )}
            {project.deployed && (
              <a href={project.deployed} target="_blank" rel="noopener noreferrer">Live demo ↗</a>
            )}
          </div>
        )}
      </motion.div>

      <button
        type="button"
        className="case-study-button"
        aria-expanded={expanded}
        aria-controls={`case-study-${project.id}`}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? 'Close case study —' : 'Open case study +'}
      </button>

      {/* Decorative corner line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 'clamp(40px, 6vw, 80px)',
          height: 'clamp(40px, 6vw, 80px)',
          borderRight: `1px solid ${project.accent}`,
          borderBottom: `1px solid ${project.accent}`,
          opacity: 0.2,
        }}
      />
    </motion.article>
  );
}

/* ══════════════════════════════════════════════════════
   PROJECTS SECTION
   ══════════════════════════════════════════════════════ */
export default function Projects() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const decorY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-padding"
      style={{ position: 'relative' }}
    >
      {/* Section header — asymmetric */}
      <div style={{ marginBottom: '10vh' }}>
        <motion.div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-gwen)',
            marginBottom: '2vh',
            marginLeft: '8vw',
          }}
        >
          {'< SELECTED_WORK />'}
        </motion.div>

        <div style={{ marginLeft: '8vw' }}>
          <GlitchText as="h2" className="text-fluid-section" intensity={3}>
            Projects
          </GlitchText>
        </div>
      </div>

      {/* Project cards grid — stacked with overlaps */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2vh',
        }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Decorative large number */}
      <motion.div
        style={{
          position: 'absolute',
          left: '-2vw',
          top: '20vh',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(8rem, 18vw, 22rem)',
          lineHeight: 0.8,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(0, 255, 231, 0.05)',
          userSelect: 'none',
          pointerEvents: 'none',
          y: decorY,
        }}
      >
        02
      </motion.div>
    </section>
  );
}
