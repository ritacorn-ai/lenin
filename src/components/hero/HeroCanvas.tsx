"use client";

import { useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { FogExp2 } from "three";
import * as THREE from "three";
import { StationModel, StationLighting } from "@/components/hero/StationModel";
import { applyCameraAtProgress } from "@/lib/three/camera-paths";
import { useScene } from "@/providers/SceneProvider";
import { designTokens } from "@/lib/design-tokens";

function CameraRig() {
  const { heroProgress } = useScene();
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3());
  const current = useRef(0);

  useFrame(() => {
    current.current += (heroProgress - current.current) * 0.08;
    applyCameraAtProgress(current.current, camera as THREE.PerspectiveCamera, target.current);
  });

  return null;
}

function SceneFog() {
  const { scene } = useThree();
  useEffect(() => {
    scene.fog = new FogExp2(designTokens.three.fogColor, designTokens.three.fogDensity);
  }, [scene]);
  return null;
}

function SceneContent() {
  const { heroFade } = useScene();

  return (
    <>
      <SceneFog />
      <StationLighting />
      <group scale={heroFade}>
        <StationModel />
      </group>
      <CameraRig />
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 7.2, 48], fov: 40, near: 0.1, far: 280 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
