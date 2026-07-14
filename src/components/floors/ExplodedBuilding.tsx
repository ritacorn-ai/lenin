"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { FLOOR_DATA, FLOOR_META, ZONE_KIND_COLORS } from "@/lib/three/floor-data";

function FloorSlab({
  floorId,
  activeFloor,
  targetFloor,
  onZoneHover,
}: {
  floorId: string;
  activeFloor: string;
  targetFloor: string;
  onZoneHover: (name: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meta = FLOOR_META.find((f) => f.id === floorId)!;
  const data = FLOOR_DATA[floorId];
  const isActive = floorId === activeFloor;
  const floorIndex = FLOOR_META.findIndex((f) => f.id === floorId);
  const activeIndex = FLOOR_META.findIndex((f) => f.id === targetFloor);
  const targetOffset = (floorIndex - activeIndex) * 4.5;
  const targetY = meta.elevation + targetOffset;

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0, meta.elevation, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[data.slab.w, 0.2, data.slab.d]} />
        <meshStandardMaterial
          color={isActive ? 0x2a3548 : 0x1a2030}
          transparent
          opacity={isActive ? 1 : 0.35}
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>

      {data.zones.map((zone) => {
        const color = ZONE_KIND_COLORS[zone.kind ?? "default"] ?? ZONE_KIND_COLORS.default;
        const c = new THREE.Color(color);

        return (
          <mesh
            key={zone.name}
            position={[zone.x, 0.35, zone.z]}
            onPointerOver={(e) => {
              e.stopPropagation();
              if (isActive) onZoneHover(zone.name);
            }}
            onPointerOut={() => onZoneHover(null)}
          >
            <boxGeometry args={[zone.w, 0.5, zone.d]} />
            <meshStandardMaterial
              color={c}
              emissive={c}
              emissiveIntensity={isActive ? 0.45 : 0.08}
              transparent
              opacity={isActive ? 0.9 : 0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function BuildingScene({
  activeFloor,
  onZoneHover,
}: {
  activeFloor: string;
  onZoneHover: (name: string | null) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[12, 18, 10]} intensity={0.9} color="#ffe0c0" />
      <directionalLight position={[-10, 10, -6]} intensity={0.25} color="#4d8fff" />
      <pointLight position={[0, 8, 0]} intensity={0.4} color="#4d8fff" distance={30} />

      {FLOOR_META.map((f) => (
        <FloorSlab
          key={f.id}
          floorId={f.id}
          activeFloor={activeFloor}
          targetFloor={activeFloor}
          onZoneHover={onZoneHover}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={16}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.1}
        autoRotate={false}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

export function ExplodedBuilding({
  activeFloor,
  onZoneHover,
}: {
  activeFloor: string;
  onZoneHover: (name: string | null) => void;
}) {
  return (
    <div className="h-[560px] w-full">
      <Canvas
        camera={{ position: [22, 18, 22], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <BuildingScene activeFloor={activeFloor} onZoneHover={onZoneHover} />
      </Canvas>
    </div>
  );
}
