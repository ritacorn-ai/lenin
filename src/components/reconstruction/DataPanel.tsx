"use client";

import { useCountUp } from "@/lib/hooks/use-count-up";
import { useTilt } from "@/lib/hooks/use-tilt";
import { RECONSTRUCTION_STATS } from "@/lib/data/content";
import { cn } from "@/lib/utils";

type Stat = (typeof RECONSTRUCTION_STATS)[number];

export function DataPanel({ stat, index }: { stat: Stat; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>(8);
  const { value, ref: countRef } = useCountUp(stat.value, 2.2);

  return (
    <div
      ref={tiltRef}
      className={cn(
        "glass group relative overflow-hidden rounded-2xl p-8",
        "transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(59,125,255,0.12)]",
        index % 3 === 1 && "lg:translate-y-8",
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />

      <div ref={countRef} className="mb-4">
        <span className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight text-white tabular-nums">
          {value}
        </span>
        <span className="text-[clamp(1.5rem,3vw,2.5rem)] font-light text-accent">
          {stat.suffix}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-text-muted">{stat.label}</p>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-accent/40 via-gold/20 to-transparent" />
    </div>
  );
}
