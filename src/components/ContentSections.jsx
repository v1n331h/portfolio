import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GlitchText from './GlitchText';
import { person, hobbies, softSkills } from '../data/about';
import { skillGroups } from '../data/skills';

const panelVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

function Section({ id, label, title, number, children, accent = 'var(--color-gwen)' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} id={id} className="section-padding content-section">
      <div className="section-kicker" style={{ color: accent }}>
        {'< '}{label}{' />'}
      </div>
      <motion.div
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={panelVariants}
      >
        <GlitchText as="h2" className="text-fluid-section" intensity={3}>
          {title}
        </GlitchText>
      </motion.div>
      <motion.div
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={panelVariants}
        transition={{ delay: 0.15 }}
        className="content-grid"
      >
        {children}
      </motion.div>
      <div className="section-index" aria-hidden="true">{number}</div>
    </section>
  );
}

export default function ContentSections() {
  return (
    <>
      <Section id="degree" label="ACADEMIC_CORE" title="Degree" number="03" accent="var(--color-glitch-cyan)">
        <article className="data-panel degree-panel">
          <span className="data-label">CURRENT DEGREE</span>
          <h3>{person.degree}</h3>
          <p>{person.college}</p>
          <dl>
            <div><dt>Location</dt><dd>{person.city}</dd></div>
            <div><dt>Period</dt><dd>{person.period}</dd></div>
            <div><dt>CGPA</dt><dd>{person.cgpa}</dd></div>
            <div><dt>Subject details</dt><dd>TODO(vineeth): Add missing degree subject details.</dd></div>
          </dl>
        </article>
        <article className="data-panel seeking-panel">
          <span className="data-label">OPEN_CHANNEL</span>
          <p>{person.seeking}</p>
        </article>
      </Section>

      <Section id="skills" label="TECHNICAL_LOADOUT" title="Skills" number="04" accent="var(--color-miles)">
        {skillGroups.map((group) => (
          <article className="data-panel skill-panel" key={group.category}>
            <span className="data-label" style={{ color: group.accent }}>{group.category}</span>
            <div className="skill-list">
              {group.items.map((item) => <span className="tag-pill" key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </Section>

      <Section id="hobbies" label="OFFLINE_PROCESS" title="Hobbies" number="06" accent="var(--color-prowler)">
        {hobbies.map((hobby) => (
          <article className="data-panel" key={hobby.name}>
            <span className="data-label">EXTRA_CURRICULAR</span>
            <h3>{hobby.name}</h3>
            <p>{hobby.line}</p>
          </article>
        ))}
      </Section>

      <Section id="soft-skills" label="HUMAN_INTERFACE" title="Soft Skills" number="07" accent="var(--color-glitch-cyan)">
        {softSkills.map((skill) => (
          <article className="data-panel soft-panel" key={skill.name}>
            <span className="data-label">HUMAN_SKILL</span>
            <h3>{skill.name}</h3>
            <p>{skill.line}</p>
          </article>
        ))}
      </Section>
    </>
  );
}
