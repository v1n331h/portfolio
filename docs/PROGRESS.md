# Portfolio upgrade progress

## Current phase
Phases 0-6 complete

## Phase plan
1. Scroll engine: shared Framer Motion scroll progress, fixed stage, pinned scenes, and continuous transitions.
2. 3D objects: install R3F/Drei, lazy model loading, scroll-driven model stage, and mobile placeholders.
3. Glitch engine: reusable DOM/3D glitch behavior, discrete keyframes, RGB split, and reduced-motion support.
4. Content sections: reorder and expand the portfolio through Hero, About, Degree, Skills, Projects, Hobbies, Soft skills, and Contact.
5. Projects: README-derived cards and expandable case studies for all projects.
6. Polish and QA: lazy loading, accessibility, mobile validation, dead-code removal, build, and final TODO report.

## Phase 0 substeps
- [done] Inspected existing source structure, components, styles, package manifest, and README.
- [done] Created repository context instructions.
- [done] Created project, skills, and about data sources.
- [done] Removed the legacy project from project UI data and references.
- [done] Verified the Phase 0 build.

## Decisions
- Use Framer Motion `useScroll`/`useTransform` for the shared scroll source because it is already installed and integrates directly with the React 19 component model.
- The project data source starts with README-dependent stubs until `docs/readmes/` is available.
- Proposed Campus Connect cool name: `WebSlinger Chat` (default), with `Campus Connect` retained as subtitle.

## Completed implementation
- Added Framer Motion shared scroll progress and a fixed, scroll-reactive WebGL stage.
- Added lazy-loaded R3F/Drei 3D objects with desktop-only and reduced-motion-safe behavior.
- Added degree, skills, hobbies, soft-skills, project, and contact content surfaces.
- Added expandable project case studies and verified README-derived details.
- Added verified README copies for Campus Connect, SuperStream AI, and SonicGraph.
- Added explicit unresolved TODO markers for details that cannot be inferred safely.
- Production build passes.

## Open TODOs
- TODO(vineeth): Replace `docs/readmes/sepsis-prediction.md` with verified project details.
- TODO(vineeth): Confirm hobby details.
- TODO(vineeth): Add LinkedIn URL.
- TODO(vineeth): Add missing degree subject details.

## Validation
- `npm run build` passes.
- Remaining warning: the lazy 3D bundle is larger than Vite's 500 kB advisory threshold. It is code-split and disabled on mobile/reduced-motion.

## Bug diagnosis
- The lazy `ScrollScene` import failed in Vite with `504 Outdated Optimize Dep` for `@react-three/drei`; without an error boundary, React unmounted the entire app.
- Added a boundary around only the optional Canvas stage, so a stage import/render failure no longer hides page content and is still logged.
- No blocking purple overlay, stuck section animation, missing model asset, or other source exception was found.

## Phase 0 commit
- Commit: `105782c` — `phase 0: audit and setup`
