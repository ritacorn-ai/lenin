/**
 * Scene Management Strategy
 *
 * The experience uses a layered scene architecture:
 *
 * 1. SCENE PROVIDER (React Context)
 *    - Coordinates scroll-driven state across 2D UI and 3D canvas
 *    - heroProgress: single source of truth for camera position
 *    - heroFade: controls hero exit transition
 *
 * 2. SCROLL LAYER (GSAP ScrollTrigger + Lenis)
 *    - Lenis provides smooth scroll input
 *    - ScrollTrigger pins sections and maps scroll → progress values
 *    - Each section owns its ScrollTrigger context (cleanup via gsap.context)
 *
 * 3. 3D LAYER (React Three Fiber)
 *    - Hero: single Canvas, procedural StationModel, CameraRig reads heroProgress
 *    - Floors: separate lazy-loaded Canvas with OrbitControls
 *    - Future: Spline model can replace StationModel via dynamic import
 *
 * 4. UI LAYER (Framer Motion + CSS)
 *    - Typography, pills, panels react to heroProgress or local hover state
 *    - Section transitions use gradient overlays + opacity fades
 *
 * 5. PERFORMANCE
 *    - Hero Canvas: always mounted (pinned section)
 *    - Floors Canvas: dynamic import, ssr: false
 *    - Below-fold sections: Next.js dynamic() with code splitting
 *    - R3F renders only when visible (hero pinned = always visible during scroll)
 *
 * INTEGRATION POINTS:
 * - AI Floorplan: parse SVG → update FLOOR_DATA zones
 * - Spline: replace <StationModel /> with <Spline scene="..." />
 * - Live data: transport.ts → API fetch in TransportHubSection
 */

export const SCENE_SECTIONS = [
  "hero",
  "reconstruction",
  "transport",
  "floors",
  "services",
  "retail",
  "history",
  "museum",
  "faq",
  "contacts",
] as const;

export type SceneSection = (typeof SCENE_SECTIONS)[number];
