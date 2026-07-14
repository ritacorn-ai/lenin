"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap-setup";

const ARCHIVAL_ITEMS = [
  { id: "blueprint", label: "Чертёж фасада", year: "1851", x: "8%", y: "12%", z: 0, w: "w-56 md:w-64" },
  { id: "photo1", label: "Фото вокзала", year: "1900", x: "58%", y: "8%", z: 40, w: "w-56 md:w-64" },
  { id: "document", label: "Указ Николая I", year: "1842", x: "30%", y: "48%", z: 80, w: "w-52 md:w-60" },
  { id: "ticket", label: "Первый билет", year: "1844", x: "72%", y: "38%", z: 20, w: "w-52 md:w-60" },
  { id: "plan", label: "Генплан 2026", year: "2026", x: "14%", y: "68%", z: 60, w: "w-56 md:w-64" },
  { id: "photo2", label: "Реконструкция", year: "2026", x: "68%", y: "62%", z: 100, w: "w-56 md:w-64" },
];

export function MuseumSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ARCHIVAL_ITEMS.forEach((item, i) => {
        gsap.to(`[data-archival="${item.id}"]`, {
          y: `+=${16 + i * 4}`,
          rotation: i % 2 === 0 ? 1.5 : -1.5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1 + i * 0.15,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="museum"
      className="section-pad relative overflow-visible bg-void noise-overlay"
      aria-label="Музей"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(77,143,255,0.05)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl">
        <header className="mb-12">
          <p className="mb-3 text-[10px] tracking-[0.4em] text-accent uppercase">Музей</p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight tracking-tight text-gradient">
            Архив вокзала
          </h2>
          <p className="mt-3 max-w-lg text-sm text-text-muted">
            Коллекция документов, чертежей и фотографий — от указа Николая I до реконструкции 2026.
          </p>
        </header>

        <div
          className="relative min-h-[72vh] md:min-h-[640px]"
          style={{ perspective: "1400px" }}
        >
          {ARCHIVAL_ITEMS.map((item) => (
            <div
              key={item.id}
              data-archival={item.id}
              className={`glass-strong absolute ${item.w} rounded-2xl p-5 transition-transform duration-500 hover:scale-[1.04] hover:shadow-[0_0_48px_rgba(77,143,255,0.12)]`}
              style={{
                left: item.x,
                top: item.y,
                transform: `translateZ(${item.z}px) rotate(${item.id.length % 2 === 0 ? -2.5 : 2.5}deg)`,
                zIndex: item.z,
              }}
            >
              <div className="mb-4 aspect-[3/4] rounded-xl bg-gradient-to-br from-white/8 via-white/3 to-transparent ring-1 ring-white/8">
                <div className="flex h-full items-end p-3">
                  <span className="text-[9px] tracking-[0.2em] text-text-dim uppercase">
                    {item.id === "blueprint" && "Архив Тона"}
                    {item.id === "photo1" && "Главархив"}
                    {item.id === "document" && "Госархив"}
                    {item.id === "ticket" && "Музей РЖД"}
                    {item.id === "plan" && "Проект 2026"}
                    {item.id === "photo2" && "Реконструкция"}
                  </span>
                </div>
              </div>
              <p className="text-sm text-accent">{item.year}</p>
              <p className="mt-1.5 text-base font-light">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
