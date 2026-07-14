"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap-setup";
import { RECONSTRUCTION_HEADLINE, RECONSTRUCTION_STATS } from "@/lib/data/content";
import { DataPanel } from "@/components/reconstruction/DataPanel";
import { ScrollFillText } from "@/components/reconstruction/ScrollFillText";

export function ReconstructionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panels = panelsRef.current;
    const fade = fadeRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (fade) {
        gsap.fromTo(fade, { opacity: 0 }, {
          opacity: 1,
          scrollTrigger: { trigger: section, start: "top 90%", end: "top 40%", scrub: 1 },
        });
      }

      if (panels) {
        gsap.fromTo(
          panels.children,
          { opacity: 0, z: -150, y: 80, rotateX: 12 },
          {
            opacity: 1, z: 0, y: 0, rotateX: 0,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panels,
              start: "top 75%",
              end: "bottom 25%",
              scrub: 1,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reconstruction"
      className="relative overflow-hidden"
      aria-label="Реконструкция"
    >
      <div ref={fadeRef} className="absolute inset-0 bg-gradient-to-b from-void via-void-deep to-void opacity-0" />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-full w-px bg-gradient-to-b from-accent/20 via-transparent to-transparent" style={{ transform: "rotate(-6deg)" }} />
        <div className="absolute top-0 right-1/3 h-full w-px bg-gradient-to-b from-gold/15 via-transparent to-transparent" style={{ transform: "rotate(4deg)" }} />
      </div>

      <div className="section-pad relative z-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] tracking-[0.4em] text-accent uppercase">Реконструкция 2026</p>
          <ScrollFillText text={RECONSTRUCTION_HEADLINE} className="mb-16 max-w-5xl" />

          <div
            ref={panelsRef}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            style={{ perspective: "1400px" }}
          >
            {RECONSTRUCTION_STATS.map((stat, i) => (
              <DataPanel key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
