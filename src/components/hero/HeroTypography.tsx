"use client";

import { HERO_LINES } from "@/lib/data/content";
import { useScene } from "@/providers/SceneProvider";
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  hero: "text-[clamp(2.5rem,9vw,7rem)] font-extralight tracking-[-0.03em] text-gradient leading-[0.95]",
  large: "text-[clamp(1.1rem,3vw,2.25rem)] font-light tracking-[0.12em] text-white/85 uppercase",
  medium: "text-[clamp(0.9rem,2vw,1.5rem)] font-light tracking-[0.25em] text-accent/90 uppercase",
};

export function HeroTypography() {
  const { heroProgress } = useScene();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      <div className="relative h-full w-full max-w-7xl px-6">
        {HERO_LINES.map((line, i) => (
          <HeroLine key={line.id} line={line} index={i} progress={heroProgress} />
        ))}
      </div>
    </div>
  );
}

function HeroLine({
  line,
  index,
  progress,
}: {
  line: (typeof HERO_LINES)[number];
  index: number;
  progress: number;
}) {
  const [start, end] = line.progress;
  const range = end - start;

  const opacity = (() => {
    if (progress < start) return 0;
    if (progress > end) return 0;
    const fadeIn = Math.min(1, (progress - start) / (range * 0.3));
    const fadeOut = Math.min(1, (end - progress) / (range * 0.3));
    return fadeIn * fadeOut;
  })();

  const depthZ = opacity * (80 + index * 12);
  const yOffset = (1 - opacity) * 50;
  const xSway = Math.sin(progress * Math.PI * 4 + index * 0.8) * 12 * opacity;
  const rotateX = (1 - opacity) * 8;
  const scale = 0.8 + opacity * 0.2;

  const topPercent =
    line.size === "hero" ? 28 :
    line.size === "large" ? 32 + index * 5 :
    52 + (index - 4) * 6;

  return (
    <p
      className={cn(
        "absolute left-0 right-0 text-center will-change-transform",
        SIZE_CLASSES[line.size],
      )}
      style={{
        opacity,
        top: `${topPercent}%`,
        transform: `
          translateX(${xSway}px)
          translateY(${yOffset}px)
          translateZ(${depthZ}px)
          rotateX(${rotateX}deg)
          scale(${scale})
        `,
        transformStyle: "preserve-3d",
        textShadow: opacity > 0.4
          ? `0 0 ${60 + index * 10}px rgba(77,143,255,${opacity * 0.3})`
          : "none",
        filter: opacity > 0.1 ? `blur(${(1 - opacity) * 3}px)` : "blur(6px)",
      }}
    >
      {line.text}
    </p>
  );
}
