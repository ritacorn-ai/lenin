"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";

type ScrollTriggerConfig = ScrollTrigger.Vars;

export function useScrollTrigger(
  config: ScrollTriggerConfig,
  deps: unknown[] = [],
) {
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    registerGsap();
    triggerRef.current = ScrollTrigger.create(config);
    return () => {
      triggerRef.current?.kill();
      triggerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return triggerRef;
}

export function useSectionReveal(
  ref: React.RefObject<HTMLElement | null>,
  options?: { start?: string; scrub?: boolean | number },
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: options?.start ?? "top 85%",
            end: "top 50%",
            scrub: options?.scrub ?? false,
            toggleActions: "play none none reverse",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [ref, options?.start, options?.scrub]);
}
