import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * GlitchText — Reusable chromatic aberration wrapper.
 *
 * Props:
 *   - children: text content
 *   - as: HTML tag (default "span")
 *   - className: additional classes
 *   - intensity: glitch offset in px (default 3)
 *   - tilt: enable 3D tilt on hover (default true)
 */
export default function GlitchText({
  children,
  as: Tag = 'span',
  className = '',
  intensity = 3,
  tilt = true,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const glitchShadow = isHovered
    ? `${-intensity}px 0 var(--color-gwen), ${intensity}px 0 var(--color-glitch-cyan)`
    : 'none';

  const tiltTransform = isHovered && tilt
    ? 'perspective(600px) rotateX(2deg) rotateY(-3deg)'
    : 'perspective(600px) rotateX(0deg) rotateY(0deg)';

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-block',
        transform: tiltTransform,
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      data-cursor-hover
    >
      <Tag
        className={className}
        style={{
          textShadow: glitchShadow,
          transition: 'text-shadow 0.15s ease',
          position: 'relative',
        }}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
