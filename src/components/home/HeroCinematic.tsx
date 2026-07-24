import { useEffect, useRef } from "react";
import "./hero-cinematic.css";

/** Tunable cinematic pseudo-video settings. */
export type HeroCinematicConfig = {
  /** Source photo — architecture is never altered. */
  imageSrc: string;
  alt: string;
  /** Total shot length before held fade (seconds). */
  durationSec: number;
  /** Dolly scale at t=0 (1 = cover). */
  dollyFrom: number;
  /** Dolly scale at end — higher = closer to entrance. */
  dollyTo: number;
  /** Focal point of zoom: [x%, y%] toward central portals. */
  focus: [number, number];
  /** Ambient micro-parallax amplitude (0–1). */
  parallaxIntensity: number;
  /** Soft sunlight pulse strength (0–1). */
  lightIntensity: number;
  /** Drifting sky haze strength (0–1). */
  atmosphereIntensity: number;
  /** Foreground traffic silhouettes. */
  trafficEnabled: boolean;
  /** Traffic opacity / presence (0–1). */
  trafficIntensity: number;
  /** When fade starts, as fraction of duration (0–1). */
  fadeStart: number;
  /** Final dissolve color. */
  fadeColor: string;
  /** Loop the approach after fade holds briefly. */
  loop: boolean;
  /** Pause between loops (seconds). */
  loopHoldSec: number;
};

export const HERO_CINEMATIC_DEFAULTS: HeroCinematicConfig = {
  imageSrc: "/assets/hero/station-facade.jpg",
  alt: "Ленинградский вокзал",
  durationSec: 9.5,
  dollyFrom: 1.02,
  dollyTo: 1.34,
  focus: [50, 48],
  parallaxIntensity: 0.35,
  lightIntensity: 0.55,
  atmosphereIntensity: 0.45,
  trafficEnabled: true,
  trafficIntensity: 0.55,
  fadeStart: 0.78,
  fadeColor: "#050A18",
  loop: true,
  loopHoldSec: 1.4,
};

type Props = {
  config?: Partial<HeroCinematicConfig>;
  className?: string;
  showScrollHint?: boolean;
};

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuad(t: number) {
  return 1 - (1 - t) * (1 - t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Full-bleed cinematic hero from a single still of Leningradsky Station.
 * Dolly-in + light parallax/atmosphere only — no AI redraw, no geometry change.
 */
export function HeroCinematic({
  config: configOverride,
  className = "",
  showScrollHint = true,
}: Props) {
  const cfgRef = useRef<HeroCinematicConfig>({
    ...HERO_CINEMATIC_DEFAULTS,
    ...configOverride,
  });
  cfgRef.current = { ...HERO_CINEMATIC_DEFAULTS, ...configOverride };
  const cfg = cfgRef.current;

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const vehicleARef = useRef<HTMLDivElement>(null);
  const vehicleBRef = useRef<HTMLDivElement>(null);
  const vehicleCRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    const stage = stageRef.current;
    const atmosphere = atmosphereRef.current;
    const haze = hazeRef.current;
    const light = lightRef.current;
    const fade = fadeRef.current;
    const hint = hintRef.current;
    if (!photo || !stage || !atmosphere || !haze || !light || !fade) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let start = performance.now();
    let running = true;
    let hintHidden = false;

    const vehicles = [vehicleARef.current, vehicleBRef.current, vehicleCRef.current];

    const applyFrame = (progress: number, elapsedSec: number) => {
      const c = cfgRef.current;
      const dollyT = easeInOutCubic(Math.min(progress, 1));
      const scale = lerp(c.dollyFrom, c.dollyTo, dollyT);
      const settle = easeOutQuad(Math.min(progress * 1.05, 1));
      const px = Math.sin(elapsedSec * 0.22) * 0.35 * c.parallaxIntensity;
      const py = Math.cos(elapsedSec * 0.18) * 0.22 * c.parallaxIntensity;

      photo.style.transform = `translate3d(${px}%, ${py * 0.6}%, 0) scale(${scale})`;
      stage.style.transform = `translate3d(${-px * 0.35}%, ${-py * 0.2}%, 0)`;

      const atmoOpacity = 0.25 + Math.sin(elapsedSec * 0.35) * 0.2;
      atmosphere.style.opacity = String(Math.max(0, atmoOpacity) * c.atmosphereIntensity);
      atmosphere.style.transform = `translate3d(${Math.sin(elapsedSec * 0.12) * 2.5}%, ${Math.cos(elapsedSec * 0.1) * 1.2}%, 0) scale(${1 + settle * 0.04})`;

      haze.style.opacity = String(
        0.35 * c.atmosphereIntensity + Math.sin(elapsedSec * 0.5) * 0.12 * c.atmosphereIntensity,
      );
      haze.style.transform = `translate3d(${-8 + settle * 18 + Math.sin(elapsedSec * 0.15) * 4}%, 0, 0)`;

      light.style.opacity = String(0.45 + Math.sin(elapsedSec * 0.28) * 0.22 * c.lightIntensity);

      const fadeWindow = Math.max(0, (progress - c.fadeStart) / Math.max(1 - c.fadeStart, 0.0001));
      const fadeOpacity = easeInOutCubic(Math.min(Math.max(fadeWindow, 0), 1));
      fade.style.opacity = String(fadeOpacity);

      if (hint) {
        const shouldHide = fadeOpacity > 0.55;
        if (shouldHide !== hintHidden) {
          hintHidden = shouldHide;
          hint.style.opacity = shouldHide ? "0" : "1";
        }
      }

      if (c.trafficEnabled) {
        const ti = c.trafficIntensity;
        if (vehicles[0]) {
          const cycle = (elapsedSec * 0.07) % 1;
          const x = lerp(-25, 125, easeInOutCubic(cycle));
          const visible = cycle > 0.04 && cycle < 0.92 ? ti * 0.75 : 0;
          vehicles[0].style.transform = `translate3d(${x}vw, 0, 0)`;
          vehicles[0].style.opacity = String(visible * (1 - fadeOpacity));
        }
        if (vehicles[1]) {
          const cycle = (elapsedSec * 0.045 + 0.35) % 1;
          const x = lerp(-20, 120, easeInOutCubic(cycle));
          const visible = cycle > 0.06 && cycle < 0.9 ? ti * 0.45 : 0;
          vehicles[1].style.transform = `translate3d(${x}vw, 0, 0)`;
          vehicles[1].style.opacity = String(visible * (1 - fadeOpacity));
        }
        if (vehicles[2]) {
          const cycle = (elapsedSec * 0.06 + 0.62) % 1;
          const x = lerp(20, -120, easeInOutCubic(cycle));
          const visible = cycle > 0.05 && cycle < 0.9 ? ti * 0.6 : 0;
          vehicles[2].style.transform = `translate3d(${x}vw, 0, 0)`;
          vehicles[2].style.opacity = String(visible * (1 - fadeOpacity));
        }
      }
    };

    if (reduced) {
      const c = cfgRef.current;
      photo.style.transform = `scale(${lerp(c.dollyFrom, c.dollyTo, 0.35)})`;
      fade.style.opacity = "0";
      atmosphere.style.opacity = String(0.2 * c.atmosphereIntensity);
      light.style.opacity = "0.5";
      return;
    }

    const tick = (now: number) => {
      if (!running) return;
      const c = cfgRef.current;

      const total = c.durationSec + (c.loop ? c.loopHoldSec : 0);
      let elapsed = (now - start) / 1000;

      if (c.loop && elapsed >= total) {
        start = now;
        elapsed = 0;
      }

      const progress = Math.min(elapsed / c.durationSec, 1);
      applyFrame(progress, elapsed);

      if (!c.loop && progress >= 1) {
        applyFrame(1, c.durationSec);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      className={`hero-cine ${className}`.trim()}
      style={{ ["--hero-fade" as string]: cfg.fadeColor }}
      aria-label="Кинематографичная заставка Ленинградского вокзала"
    >
      <div ref={stageRef} className="hero-cine__stage">
        <img
          ref={photoRef}
          className="hero-cine__photo"
          src={cfg.imageSrc}
          alt={cfg.alt}
          width={1024}
          height={683}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          style={{
            objectPosition: `${cfg.focus[0]}% ${cfg.focus[1]}%`,
            transformOrigin: `${cfg.focus[0]}% ${cfg.focus[1]}%`,
          }}
        />

        <div ref={atmosphereRef} className="hero-cine__atmosphere" aria-hidden />
        <div ref={hazeRef} className="hero-cine__haze" aria-hidden />
        <div ref={lightRef} className="hero-cine__light" aria-hidden />

        {cfg.trafficEnabled ? (
          <div className="hero-cine__traffic" aria-hidden>
            <div ref={vehicleARef} className="hero-cine__vehicle hero-cine__vehicle--a" />
            <div ref={vehicleBRef} className="hero-cine__vehicle hero-cine__vehicle--b" />
            <div ref={vehicleCRef} className="hero-cine__vehicle hero-cine__vehicle--c" />
          </div>
        ) : null}

        <div className="hero-cine__vignette" aria-hidden />
      </div>

      <div ref={fadeRef} className="hero-cine__fade" aria-hidden />

      {showScrollHint ? (
        <div ref={hintRef} className="hero-cine__hint">
          <div className="hero-cine__hint-line" />
          <span className="hero-cine__hint-text">Листайте дальше</span>
        </div>
      ) : null}
    </section>
  );
}
