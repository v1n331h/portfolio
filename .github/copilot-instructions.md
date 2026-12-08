# Copilot repository instructions

## Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- Lenis smooth scrolling
- Future 3D stack: Three.js, React Three Fiber, Drei

## Palette
- INK: #03071e
- GWEN: #ff1973
- MILES: #e20b17
- PROWLER: #3a0ca3
- GLITCH_CYAN: #00ffe7
- PAPER: #f0e7d8

## Design rules
- Spider-Verse visual language: halftone, scan lines, chromatic offsets, asymmetric panels, and abrupt palette-only glitch transitions.
- Preserve the existing continuous-scroll experience.
- Prefer transform and opacity animation. Keep GPU-heavy effects bounded and disable big motion for `prefers-reduced-motion`.
- Mobile is content-first and touch-safe; no custom cursor or heavy WebGL where low-power/mobile rules apply.

## Content rules
- Store project content in `src/data/projects.js`.
- Store skills in `src/data/skills.js`.
- Store personal and hobby content in `src/data/about.js`.
- Project descriptions may only come from files in `docs/readmes/` or explicit verified project details in the current task.
- A deployed link appears only when present in the README.
- Unknown information must use `TODO(vineeth):` and remain visible in code and `docs/PROGRESS.md`.
- Never invent facts or metrics. Keep claims consistent with the resume.

Before any work, read docs/PROGRESS.md and continue from the last logged step.
