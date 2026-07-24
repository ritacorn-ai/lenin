import { type ReactNode } from "react";
import { useLenis } from "@/lib/motion/use-lenis";
import { useGsapRegister } from "@/lib/motion/gsap-setup";
import { NavigationProvider } from "@/providers/NavigationProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  useGsapRegister();
  useLenis();

  return <NavigationProvider>{children}</NavigationProvider>;
}
