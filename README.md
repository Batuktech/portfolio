# Batuukka — AI Infrastructure Portfolio

A cinematic, dark founder portfolio that feels like an **AI infrastructure command center** — 3D node network, GSAP scroll storytelling, and an animated infrastructure map.

> _I build AI infrastructure that moves from idea → runtime → cloud._

## Stack

- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS** — custom black/green brand tokens
- **Three.js** — hero node network (lazy-loaded, client-only)
- **GSAP + ScrollTrigger** — pinned story timeline, architecture pulses, philosophy reveal
- **Lenis** — smooth scroll, synced to ScrollTrigger
- **Framer Motion** — section reveals & micro-interactions

All animation respects `prefers-reduced-motion`.

## Run locally

```bash
npm install      # already done in this workspace
npm run dev      # http://localhost:3000

npm run lint     # ESLint (next/core-web-vitals)
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
src/
  app/
    layout.tsx        # metadata, fonts (system stacks), shell, providers
    page.tsx          # section composition
    globals.css       # base theme, grain, scrollbar, reduced-motion
  components/
    SmoothScroll.tsx  # Lenis ↔ GSAP ScrollTrigger bridge
    Navbar.tsx        # responsive glass nav + mobile sheet
    Hero.tsx          # headline, floating labels, CTAs, terminal line
    HeroScene.tsx     # Three.js green node network (dynamic, ssr:false)
    TerminalLine.tsx  # looping typewriter
    StoryTimeline.tsx # GSAP-pinned, scrubbed 6-layer build path
    ProjectCard.tsx   # spotlight case-study card
    Projects.tsx
    ArchitectureMap.tsx # animated SVG system map with routed pulses
    SkillsGrid.tsx
    Philosophy.tsx    # word-by-word scrub reveal
    ContactCTA.tsx
    SectionHeader.tsx / GlowButton.tsx / Footer.tsx
  data/               # site, projects, skills, story, architecture
  hooks/              # useGSAP, useReducedMotion
  lib/cn.ts
```

## Customizing

- **Content**: edit `src/data/*` — projects, skills, story steps, the system map, and links/handles live in `site.ts`.
- **Brand colors**: `tailwind.config.ts` (`void/ink/carbon` blacks, `forest/core/neon/sage` greens).
- **3D density/feel**: tune `NODE_COUNT`, `MAX_DIST` and rotation speed in `HeroScene.tsx`.
