"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";

type SceneState = {
  heroProgress: number;
  heroFade: number;
  activeSection: string;
  setHeroProgress: (p: number) => void;
  setHeroFade: (f: number) => void;
  setActiveSection: (s: string) => void;
};

const SceneContext = createContext<SceneState | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [heroProgress, setHeroProgress] = useState(0);
  const [heroFade, setHeroFade] = useState(1);
  const [activeSection, setActiveSection] = useState("hero");
  const progressRef = useRef(0);

  const setHeroProgressSmooth = (p: number) => {
    progressRef.current = p;
    setHeroProgress(p);
  };

  return (
    <SceneContext.Provider
      value={{
        heroProgress,
        heroFade,
        activeSection,
        setHeroProgress: setHeroProgressSmooth,
        setHeroFade,
        setActiveSection,
      }}
    >
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error("useScene must be used within SceneProvider");
  return ctx;
}
