```
███████╗██████╗ ██╗██████╗ ███████╗██████╗       ██╗   ██╗███████╗██████╗ ███████╗███████╗
██╔════╝██╔══██╗██║██╔══██╗██╔════╝██╔══██╗      ██║   ██║██╔════╝██╔══██╗██╔════╝██╔════╝
███████╗██████╔╝██║██║  ██║█████╗  ██████╔╝█████╗██║   ██║█████╗  ██████╔╝███████╗█████╗
╚════██║██╔═══╝ ██║██║  ██║██╔══╝  ██╔══██╗╚════╝╚██╗ ██╔╝██╔══╝  ██╔══██╗╚════██║██╔══╝
███████║██║     ██║██████╔╝███████╗██║  ██║       ╚████╔╝ ███████╗██║  ██║███████║███████╗
╚══════╝╚═╝     ╚═╝╚═════╝ ╚══════╝╚═╝  ╚═╝        ╚═══╝  ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝
                              P O R T F O L I O
```

<div align="center">

**A brutalist, Spider-Verse-inspired portfolio built with obsessive attention to detail.**

`React` · `Vite` · `Tailwind CSS v4` · `Framer Motion` · `Lenis`

---

</div>

## 🕷️ The Vibe

This isn't a template. This is a **digital comic panel** brought to life.

Inspired by **Minh Pham's** aggressive typographic compositions and the chromatic aberration visual language of *Spider-Man: Into the Spider-Verse*, this portfolio rejects the symmetry and predictability of standard developer portfolios.

**Design principles:**
- **Asymmetric layouts** — nothing is centered, everything is intentionally offset
- **Halftone + noise textures** — CSS-only, no heavy 3D libraries
- **Chromatic aberration** — dual-color glitch shadows (`#ff1973` left, `#00ffe7` right)
- **Fluid typography** — `clamp(3rem, 8vw, 10rem)` for headlines that dominate on desktop and scale perfectly to mobile
- **Viewport-unit spacing** — `vw` and `vh` everywhere, zero `p-4` padding

---

## ⚡ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Build** | Vite | Sub-second HMR, ESBuild bundling |
| **UI** | React 19 | Concurrent rendering, modern hooks |
| **Styling** | Tailwind CSS v4 | Native CSS theme tokens, no PostCSS config needed |
| **Animation** | Framer Motion | Spring physics, scroll-linked transforms, layout animations |
| **Scroll** | Lenis | Heavy, inertia-based smooth scrolling |
| **Fonts** | Anton + JetBrains Mono | Display impact + monospace precision |

---

## 🎨 Color System

```
INK          #03071e  ████  Deep void background
GWEN         #ff1973  ████  Primary accent / Glitch Left
MILES        #e20b17  ████  Action red
PROWLER      #3a0ca3  ████  Shadow purple
GLITCH_CYAN  #00ffe7  ████  Secondary accent / Glitch Right
PAPER        #f0e7d8  ████  Text / foreground
```

---

## 🚀 Performance Features

- **Zero Three.js** — All textures (halftone dots, noise grain) are pure CSS. No WebGL overhead.
- **CSS-only scan lines** — Repeating linear gradients, not canvas rendering.
- **Spring-based animations** — Framer Motion springs instead of CSS transitions for physics-accurate motion.
- **Lazy scroll triggers** — `useInView` with `once: true` ensures animations fire once, not repeatedly.
- **`mix-blend-mode: difference`** cursor — GPU-composited, no JS color calculations.
- **Responsive cursor** — Custom cursor auto-hides on touch devices.

---

## 📂 Architecture

```
src/
├── index.css                 # Design system: tokens, halftone, noise, glitch keyframes
├── main.jsx                  # React entry point
├── App.jsx                   # Lenis smooth scroll + layout composition
└── components/
    ├── Cursor.jsx            # Framer Motion custom cursor (mix-blend-mode)
    ├── GlitchText.jsx        # Reusable chromatic aberration hover wrapper
    ├── Hero.jsx              # Massive fluid type, floating shapes, parallax
    ├── Projects.jsx          # Overlapping card collage, featured badges
    ├── About.jsx             # Asymmetric 2-col bio + skill taxonomy
    └── Contact.jsx           # Staggered links, split title
```

---

## 🛠️ Run Locally

```bash
# Clone
git clone https://github.com/v1n331h/portfolio.git
cd portfolio

# Install
npm install

# Dev server (localhost:5173)
npm run dev

# Production build
npm run build
npm run preview
```

---

## 📝 License

MIT — Build something beautiful with it.

---

<div align="center">

*"Anyone can wear the mask."*

</div>
