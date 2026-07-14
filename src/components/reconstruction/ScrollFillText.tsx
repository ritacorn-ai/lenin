"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap-setup";
import { cn } from "@/lib/utils";

export function ScrollFillText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fill = fillRef.current;
    if (!el || !fill) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        el,
        { opacity: 0.1 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <h2
      ref={ref}
      className={cn(
        "relative text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.15] font-light tracking-tight",
        className,
      )}
    >
      <span className="text-white/10">{text}</span>
      <span
        ref={fillRef}
        className="absolute inset-0 text-gradient-accent"
        style={{ clipPath: "inset(0 100% 0 0)" }}
        aria-hidden
      >
        {text}
      </span>
    </h2>
  );
}
