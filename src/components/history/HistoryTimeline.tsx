"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";
import { HISTORY_MILESTONES } from "@/lib/data/history";
import { cn } from "@/lib/utils";
import { TrainMarker } from "@/components/history/TrainMarker";

function getTravel(track: HTMLElement) {
  const lastCard = track.querySelector<HTMLElement>("[data-milestone]:last-child");
  if (!lastCard) return Math.max(0, track.scrollWidth - window.innerWidth);

  const endX = lastCard.offsetLeft + lastCard.offsetWidth - window.innerWidth + 16;
  return Math.max(0, endX);
}

function getLeadIn() {
  return Math.round(window.innerHeight * 0.35);
}

function getLeadOut() {
  return Math.round(window.innerHeight);
}

export function HistoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const train = trainRef.current;
    if (!container || !track || !train) return;

    registerGsap();

    let ctx: gsap.Context | null = null;

    const getTrainTravel = () => {
      const parent = train.parentElement;
      if (!parent) return 0;
      return Math.max(0, parent.clientWidth - train.offsetWidth - 8);
    };

    const setup = () => {
      const travel = getTravel(track);
      const leadIn = getLeadIn();
      const leadOut = getLeadOut();

      container.style.height = `calc(135svh + ${travel + leadOut}px)`;

      ctx?.revert();
      ctx = gsap.context(() => {
        gsap.set(track, { x: 0 });
        gsap.set(train, { x: 0 });
        if (progressRef.current) gsap.set(progressRef.current, { scaleX: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${leadIn + getTravel(track) + leadOut}`,
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: 0, duration: leadIn, ease: "none" });
        tl.to(train, { x: 0, duration: leadIn, ease: "none" }, "<");
        if (progressRef.current) {
          tl.to(progressRef.current, { scaleX: 0, duration: leadIn, ease: "none" }, "<");
        }

        tl.to(track, { x: () => -getTravel(track), duration: getTravel(track), ease: "none" });
        tl.to(train, { x: () => getTrainTravel(), duration: getTravel(track), ease: "none" }, "<");
        if (progressRef.current) {
          tl.to(progressRef.current, { scaleX: 1, duration: getTravel(track), ease: "none" }, "<");
        }

        tl.to(track, { x: () => -getTravel(track), duration: leadOut, ease: "none" });
        tl.to(train, { x: () => getTrainTravel(), duration: leadOut, ease: "none" }, "<");
      }, container);

      ScrollTrigger.refresh();
    };

    setup();

    const refresh = () => setup();
    const images = container.querySelectorAll("img");
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", refresh, { once: true });
    });
    window.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="history"
      className="relative scroll-mt-24 bg-void-deep"
      aria-label="История"
    >
      <div ref={containerRef} className="relative">
        {/* Vertical approach: history rises to screen center before horizontal scrub */}
        <div className="h-[35svh] bg-void-deep" aria-hidden />

        <div ref={panelRef} className="sticky top-0 h-svh overflow-hidden bg-void-deep noise-overlay">
          <header className="absolute top-8 left-8 right-8 z-30 md:left-12 md:right-12">
            <p className="text-[10px] tracking-[0.4em] text-accent uppercase">История</p>
            <h2 className="mt-2 max-w-2xl text-[clamp(1.25rem,2.5vw,2rem)] font-extralight text-gradient">
              175 лет железнодорожного наследия
            </h2>
          </header>

          <div className="absolute top-8 right-8 z-30 hidden md:block">
            <div className="h-px w-32 overflow-hidden bg-white/10">
              <div
                ref={progressRef}
                className="h-full origin-left scale-x-0 bg-accent"
                style={{ width: "100%" }}
              />
            </div>
          </div>

          <div className="absolute bottom-6 left-0 right-0 z-30 md:bottom-8">
            <div className="relative mx-8 md:mx-12">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent/50 via-accent to-accent/50 shadow-[0_0_16px_rgba(77,143,255,0.55)]"
                aria-hidden
              />
              <div
                ref={trainRef}
                className="absolute left-0 top-0 z-10 will-change-transform"
                aria-hidden
              >
                <div className="-translate-y-[78%]">
                  <TrainMarker />
                </div>
              </div>
              <div className="flex justify-between pt-4">
                {HISTORY_MILESTONES.map((m) => (
                  <span
                    key={m.year}
                    className="text-[11px] font-medium tracking-wide text-accent/90 md:text-[13px]"
                  >
                    {m.year}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 top-0 bottom-32 overflow-hidden md:bottom-36">
            <div ref={trackRef} className="flex h-full w-max items-center will-change-transform">
              <div className="min-w-[4vw]" />
              {HISTORY_MILESTONES.map((milestone, i) => (
                <MilestoneCard key={milestone.year} milestone={milestone} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MilestoneCard({
  milestone,
  index,
}: {
  milestone: (typeof HISTORY_MILESTONES)[number];
  index: number;
}) {
  const parallaxOffset = index % 2 === 0 ? 0 : 40;

  return (
    <div
      data-milestone
      className={cn(
        "relative mx-4 flex min-w-[62vw] shrink-0 flex-col gap-6 md:mx-6 md:min-w-[48vw] md:flex-row",
        index % 2 === 1 && "md:flex-row-reverse",
      )}
      style={{ transform: `translateY(${parallaxOffset}px)` }}
    >
      <div className="glass relative aspect-[4/3] w-full overflow-hidden rounded-3xl md:w-[48%]">
        <Image
          src={milestone.image}
          alt={milestone.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 62vw, 48vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void-deep/90 via-void-deep/25 to-void-deep/10" />
        <div className="absolute bottom-4 left-4 right-4 glass rounded-lg px-3 py-1.5">
          <p className="text-[9px] tracking-[0.15em] text-text-dim uppercase">
            {milestone.photoCredit}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col justify-center md:w-[48%]">
        <p className="text-[clamp(2.5rem,5vw,4rem)] font-extralight text-accent">
          {milestone.year}
        </p>
        <h3 className="mt-4 text-[clamp(1.25rem,2.5vw,2rem)] font-light tracking-tight">
          {milestone.title}
        </h3>
        <p className="mt-5 max-w-md leading-relaxed text-text-muted">
          {milestone.description}
        </p>
        <div className="mt-6 h-px w-24 bg-gradient-to-r from-accent/50 to-transparent" />
      </div>
    </div>
  );
}
