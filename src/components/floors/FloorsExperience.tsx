"use client";

import { useState, Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import { FLOOR_META, type FloorZone } from "@/lib/three/floor-data";
import { cn } from "@/lib/utils";

const ExplodedBuilding = dynamic(
  () => import("@/components/floors/ExplodedBuilding").then((m) => m.ExplodedBuilding),
  { ssr: false, loading: () => <FloorLoader /> },
);

function FloorLoader() {
  return (
    <div className="flex h-[560px] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" />
    </div>
  );
}

export function FloorsExperience() {
  const [activeFloor, setActiveFloor] = useState("1");
  const [hoveredZone, setHoveredZone] = useState<FloorZone | null>(null);
  const floor = FLOOR_META.find((f) => f.id === activeFloor);

  useEffect(() => {
    setHoveredZone(null);
  }, [activeFloor]);

  return (
    <section
      id="floors"
      className="section-pad relative scroll-mt-24 overflow-hidden bg-void-deep noise-overlay"
      aria-label="Схема вокзала"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <p className="mb-2 text-[10px] tracking-[0.4em] text-accent uppercase">3D-схема</p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-extralight tracking-tight text-gradient">
            Этажи вокзала
          </h2>
          <p className="mt-3 max-w-lg text-sm text-text-muted">
            Вращайте, масштабируйте и выбирайте этаж. Готово к подключению AI-плана.
          </p>
        </header>

        <div className="mb-6 flex flex-wrap gap-2">
          {FLOOR_META.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFloor(f.id)}
              className={cn(
                "glass rounded-full px-5 py-2.5 text-sm transition-all duration-500",
                activeFloor === f.id
                  ? "bg-accent/20 text-white ring-1 ring-accent/40 shadow-[0_0_24px_rgba(77,143,255,0.15)]"
                  : "text-text-muted hover:text-white",
              )}
            >
              <span className="font-mono font-light">{f.label}</span>
              <span className="ml-2 hidden text-xs sm:inline">{f.title}</span>
            </button>
          ))}
        </div>

        <div className="glass-strong overflow-hidden rounded-3xl">
          <Suspense fallback={<FloorLoader />}>
            <ExplodedBuilding activeFloor={activeFloor} onZoneHover={setHoveredZone} />
          </Suspense>
        </div>

        <div className="mt-5 flex items-center justify-between gap-6">
          <div className="min-w-0">
            <p className="text-sm text-accent">{floor?.title}</p>
            {hoveredZone ? (
              <>
                <p className="mt-1 text-lg font-light">{hoveredZone.name}</p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-text-muted">
                  {hoveredZone.description}
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-text-dim">
                Наведите на иконку зоны, чтобы узнать подробности
              </p>
            )}
          </div>
          <p className="text-[10px] tracking-wide text-text-dim">
            Перетащите для вращения · Колёсико для масштаба
          </p>
        </div>
      </div>
    </section>
  );
}
