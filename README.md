# Leningradsky Station — Immersive Digital Experience

Premium concept website for the renovated Leningradsky Railway Station in Moscow.

## Stack

- **Next.js 15** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS 4**
- **Framer Motion** — UI choreography
- **GSAP + ScrollTrigger** — scroll-driven cinema
- **Lenis** — smooth scroll
- **Three.js + React Three Fiber + Drei** — 3D scenes
- **Shadcn-style UI** (Radix + CVA)

## Quick Start

```bash
cd experience
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
experience/
├── public/
│   └── assets/          # Placeholder asset structure (see below)
├── src/
│   ├── app/
│   │   ├── layout.tsx   # Root layout + providers
│   │   ├── page.tsx     # Main journey page
│   │   └── globals.css  # Design tokens + utilities
│   ├── components/
│   │   ├── hero/        # 3D flythrough + typography + quick nav
│   │   ├── reconstruction/
│   │   ├── transport/
│   │   ├── floors/
│   │   ├── services/
│   │   ├── retail/
│   │   ├── history/
│   │   ├── museum/
│   │   ├── faq/
│   │   ├── contacts/
│   │   ├── layout/
│   │   └── ui/
│   ├── lib/
│   │   ├── data/        # Content, transport, services, etc.
│   │   ├── three/       # Camera paths, materials, floor data
│   │   ├── motion/      # GSAP setup, Lenis, ScrollTrigger hooks
│   │   ├── hooks/       # Magnetic, tilt, count-up
│   │   ├── design-tokens.ts
│   │   └── utils.ts
│   └── providers/
│       ├── AppProviders.tsx
│       └── SceneProvider.tsx
```

## Architecture

### Scene Management (`SceneProvider`)

Global state for cross-section coordination:
- `heroProgress` — 0→1 scroll progress through flythrough
- `heroFade` — opacity fade at hero exit
- `activeSection` — current story section

### ScrollTrigger Architecture

| Section | Pin | Scrub | Behavior |
|---------|-----|-------|----------|
| Hero | ✓ 500vh | 1 | Camera path + text layers + nav pills |
| Reconstruction | — | 1 | Scroll-fill text + panel depth |
| History | ✓ dynamic | 1 | Horizontal scroll + train position |
| Museum | — | 1 | Parallax archival layers |

Lenis syncs with ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`.

### Three.js Architecture

**Hero Scene** (`HeroCanvas` → `StationModel`):
- Procedural neoclassical facade + main hall + tech concourse
- CatmullRom camera path (5 stages)
- `CameraRig` interpolates position each frame

**Floors Scene** (`ExplodedBuilding`):
- 5 floor slabs with zone meshes
- Active floor separation via Y-offset
- OrbitControls for rotation
- Ready for AI floorplan integration via `FLOOR_DATA`

### Motion System

- **GSAP ScrollTrigger** — pinned sections, scrub animations
- **Framer Motion** — component enter/exit, layout, hover
- **CSS tokens** — `--ease-cinematic`, `--duration-*`
- **Hooks** — `useMagnetic`, `useTilt`, `useCountUp`

### Placeholder Assets

```
public/assets/
├── brand/          # Logo, mark
├── hero/           # Facade photography
├── station/        # Interior photography
├── history/        # Archival photos
├── floorplans/     # AI floorplan (future)
└── fonts/          # MoscowSans.woff2
```

Copy assets from the parent project's `/assets` folder:

```bash
cp -r ../assets/* public/assets/
```

## Future Integration

- **AI Floorplan**: Replace `FLOOR_DATA` zones with parsed SVG/PDF geometry
- **Spline**: Drop in `@splinetool/react-spline` for hero model upgrade
- **Live API**: Connect transport boards to RZD/Moscow Transport APIs
- **Photography**: Replace gradient placeholders in history/museum sections

## Performance

- Dynamic imports for below-fold sections
- R3F Canvas only where needed (hero, floors)
- `dpr` capped at 1.5
- Instanced meshes for checker floors
- `prefers-reduced-motion` respected
