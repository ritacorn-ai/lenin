"use client";

import { type ReactNode } from "react";
import { useLenis } from "@/lib/motion/use-lenis";
import { useGsapRegister } from "@/lib/motion/gsap-setup";
import { SceneProvider } from "@/providers/SceneProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  useGsapRegister();
  useLenis();

  return <SceneProvider>{children}</SceneProvider>;
}
