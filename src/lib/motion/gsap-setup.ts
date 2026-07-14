"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

// Register as soon as the client bundle loads — before any useEffect runs.
if (typeof window !== "undefined") {
  registerGsap();
}

export function useGsapRegister() {
  useEffect(() => {
    registerGsap();
  }, []);
}

export { gsap, ScrollTrigger };
