"use client";

import { useEffect, useRef, lazy, Suspense } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";
import { HeroTypography } from "@/components/hero/HeroTypography";
import { QuickNavPills } from "@/components/hero/QuickNavPills";
import { useScene } from "@/providers/SceneProvider";
import { HERO_STAGES_LABELS } from "@/lib/data/content";
import { designTokens } from "@/lib/design-tokens";

const HeroCanvas = lazy(() =>
  import("@/components/hero/HeroCanvas").then((m) => ({ default: m.HeroCanvas })),
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const { setHeroProgress, setHeroFade } = useScene();

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const vignette = vignetteRef.current;
    if (!section || !pin) return;

    registerGsap();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${designTokens.three.heroScrollVh}%`,
        pin: pin,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setHeroProgress(p);
          setHeroFade(p < 0.88 ? 1 : 1 - (p - 0.88) / 0.12);
        },
      });

      if (vignette) {
        gsap.to(vignette, {
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=80%",
            scrub: 1,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [setHeroProgress, setHeroFade]);

  return (
    <section ref={sectionRef} id="hero" className="relative" aria-label="Immersive flythrough">
      <div ref={pinRef} className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 volumetric-bg" />
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
        <HeroTypography />
        <QuickNavPills />

        <div
          ref={vignetteRef}
          className="hero-vignette pointer-events-none absolute inset-0 z-[5] opacity-0"
        />

        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 md:flex">
          {HERO_STAGES_LABELS.map((label, i) => (
            <StageIndicator key={label} index={i} label={label} />
          ))}
        </div>

        <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
          <span className="text-[10px] tracking-[0.4em] text-text-dim uppercase">Прокрутите для пролёта</span>
        </div>
      </div>
    </section>
  );
}

function StageIndicator({ index, label }: { index: number; label: string }) {
  const { heroProgress } = useScene();
  const total = 6;
  const stageStart = index / total;
  const stageEnd = (index + 1) / total;
  const active = heroProgress >= stageStart && heroProgress < stageEnd;

  return (
    <div className="flex items-center gap-3">
      <div
        className="h-1.5 w-1.5 rounded-full transition-all duration-700"
        style={{
          background: active ? "#4d8fff" : "rgba(255,255,255,0.15)",
          boxShadow: active ? "0 0 16px rgba(77,143,255,0.7)" : "none",
          transform: active ? "scale(1.6)" : "scale(1)",
        }}
      />
      <span
        className="text-[9px] tracking-[0.2em] uppercase transition-opacity duration-500"
        style={{ opacity: active ? 1 : 0.3, color: active ? "#fff" : "#7d8aa0" }}
      >
        {label}
      </span>
    </div>
  );
}
