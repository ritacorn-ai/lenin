import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";
import { HISTORY_MILESTONES } from "@/lib/data/history";
import { cn } from "@/lib/utils";
import { TrainMarker } from "@/components/history/TrainMarker";
import { HistoryRails } from "@/components/history/HistoryRails";

const YEAR_SLOT = 88;

/**
 * Vertical history: years scrub on scroll, train moves slowly top→bottom on rails.
 * Train + rails share an edge fade so the train dissolves only as it leaves the track.
 */
export function HistoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railTrackRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const yearsTrackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const railTrack = railTrackRef.current;
    const train = trainRef.current;
    const yearsTrack = yearsTrackRef.current;
    if (!container || !railTrack || !train || !yearsTrack) return;

    registerGsap();

    const total = HISTORY_MILESTONES.length;
    const scrollLength = () => window.innerHeight * Math.max(7, total * 1.35);

    const getTrainTravel = () =>
      Math.max(0, railTrack.clientHeight - train.offsetHeight);

    const ctx = gsap.context(() => {
      gsap.set(train, { y: 0, force3D: true });
      gsap.set(yearsTrack, { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollLength()}`,
          pin: true,
          scrub: 1.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.round(self.progress * (total - 1)),
            );
            setActive(idx);
          },
        },
      });

      tl.fromTo(
        train,
        { y: 0 },
        {
          y: () => getTrainTravel(),
          ease: "none",
          duration: 1,
        },
        0,
      );

      tl.fromTo(
        yearsTrack,
        { y: 0 },
        {
          y: () => -((total - 1) * YEAR_SLOT),
          ease: "none",
          duration: 1,
        },
        0,
      );
    }, container);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    const images = container.querySelectorAll("img");
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", refresh, { once: true });
    });
    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      ctx.revert();
    };
  }, []);

  const milestone = HISTORY_MILESTONES[active] ?? HISTORY_MILESTONES[0];

  return (
    <section id="history" className="relative bg-[#000B1E]" aria-label="История вокзала">
      <div ref={containerRef} className="relative h-svh overflow-hidden">
        <div className="absolute top-8 left-8 z-20 md:left-12">
          <p className="text-[11px] tracking-[0.35em] text-white/45 uppercase">История</p>
          <h2 className="mt-2 text-[clamp(1.35rem,2.8vw,2.25rem)] font-light text-white">
            История&nbsp;вокзала
          </h2>
        </div>

        <div className="grid h-full grid-cols-1 gap-8 px-8 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:px-12">
          <div className="relative flex min-h-0 flex-col justify-center">
            <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[16px] border border-white/10">
              {HISTORY_MILESTONES.map((m, i) => (
                <img
                  key={m.year}
                  src={m.image}
                  alt={m.imageAlt}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000B1E]/80 via-transparent to-transparent" />
            </div>

            <div className="mt-5 max-w-lg transition-opacity duration-300">
              <p className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-extralight text-white">{milestone.year}</p>
              <h3 className="mt-2 text-lg font-light text-white md:text-xl">{milestone.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/60">{milestone.description}</p>
              <p className="mt-3 text-[10px] tracking-[0.2em] text-white/30 uppercase">
                {milestone.photoCredit}
              </p>
            </div>
          </div>

          <div className="relative hidden md:grid md:grid-cols-[auto_1fr] md:items-stretch md:gap-8">
            <div className="relative mx-auto h-full w-[120px]">
              {/* Shared mask: rails + train fade together at track edges */}
              <div
                ref={railTrackRef}
                className="absolute inset-x-0 top-[4%] bottom-[4%] z-10 flex justify-center"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 12%, black 78%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 12%, black 78%, transparent 100%)",
                }}
              >
                <HistoryRails className="pointer-events-none absolute inset-0 mx-auto w-12" />
                <div
                  ref={trainRef}
                  className="relative z-10 h-fit w-fit will-change-transform"
                  aria-hidden
                >
                  <TrainMarker />
                </div>
              </div>
            </div>

            <div
              className="relative h-[280px] self-center overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
              }}
            >
              <div
                ref={yearsTrackRef}
                className="flex flex-col will-change-transform"
                style={{ paddingTop: 120 }}
              >
                {HISTORY_MILESTONES.map((m, i) => (
                  <div
                    key={m.year}
                    className={cn(
                      "flex h-[88px] items-center justify-start transition-all duration-300",
                      i === active ? "text-white" : "text-white/25",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[clamp(1.6rem,2.6vw,2.35rem)] font-light tabular-nums transition-transform duration-300",
                        i === active && "scale-110",
                      )}
                    >
                      {m.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-8 right-8 flex gap-3 overflow-x-auto md:hidden">
            {HISTORY_MILESTONES.map((m, i) => (
              <span
                key={m.year}
                className={cn(
                  "shrink-0 text-sm tabular-nums",
                  i === active ? "text-white" : "text-white/30",
                )}
              >
                {m.year}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
