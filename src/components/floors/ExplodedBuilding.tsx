"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  FLOOR_DATA,
  FLOOR_META,
  ZONE_KIND_COLORS,
  type FloorZone,
} from "@/lib/three/floor-data";
import { ZONE_ICON_MAP } from "@/components/floors/ZoneIcons";

function ZoneMarker({
  zone,
  isActive,
  isHovered,
  onHover,
}: {
  zone: FloorZone;
  isActive: boolean;
  isHovered: boolean;
  onHover: (zone: FloorZone | null) => void;
}) {
  if (zone.kind === "corridor" || !isActive) return null;

  const Icon = ZONE_ICON_MAP[zone.icon];

  return (
    <Html
      position={[zone.x, 0.72, zone.z]}
      center
      distanceFactor={14}
      zIndexRange={[40, 0]}
      style={{ pointerEvents: "auto" }}
    >
      <div
        className="group relative flex flex-col items-center"
        onPointerEnter={() => onHover(zone)}
        onPointerLeave={() => onHover(null)}
      >
        <div
          className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
            isHovered
              ? "border-accent/60 bg-accent/25 text-white shadow-[0_0_18px_rgba(77,143,255,0.35)]"
              : "border-white/15 bg-void-deep/80 text-white/70 backdrop-blur-sm hover:border-white/30 hover:text-white"
          }`}
        >
          <Icon size={13} strokeWidth={1.75} />
        </div>

        {isHovered && (
          <div className="absolute bottom-full left-1/2 z-50 mb-2 w-52 -translate-x-1/2 rounded-xl border border-white/10 bg-void-deep/95 px-3 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <p className="text-[11px] font-medium text-white">{zone.name}</p>
            <p className="mt-1 text-[10px] leading-relaxed text-text-muted">{zone.description}</p>
          </div>
        )}
      </div>
    </Html>
  );
}

function ZoneBlock({
  zone,
  isActive,
  isHovered,
  onHover,
}: {
  zone: FloorZone;
  isActive: boolean;
  isHovered: boolean;
  onHover: (zone: FloorZone | null) => void;
}) {
  const color = ZONE_KIND_COLORS[zone.kind ?? "default"] ?? ZONE_KIND_COLORS.default;
  const c = new THREE.Color(color);
  const isCorridor = zone.kind === "corridor";
  const height = isCorridor ? 0.08 : 0.42;
  const y = isCorridor ? 0.12 : 0.34;

  return (
    <group position={[zone.x, y, zone.z]}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          if (isActive && !isCorridor) onHover(zone);
        }}
        onPointerOut={() => {
          if (isActive && !isCorridor) onHover(null);
        }}
      >
        <boxGeometry args={[zone.w, height, zone.d]} />
        <meshStandardMaterial
          color={c}
          emissive={c}
          emissiveIntensity={isActive ? (isHovered ? 0.22 : 0.12) : 0.04}
          transparent
          opacity={isActive ? (isCorridor ? 0.55 : 0.82) : 0.22}
          roughness={0.72}
          metalness={0.08}
        />
      </mesh>

      {isActive && !isCorridor && (
        <mesh position={[0, height / 2 + 0.01, 0]}>
          <boxGeometry args={[zone.w + 0.06, 0.02, zone.d + 0.06]} />
          <meshBasicMaterial
            color={isHovered ? "#8eb4e8" : "#5a6d82"}
            transparent
            opacity={isHovered ? 0.55 : 0.28}
          />
        </mesh>
      )}
    </group>
  );
}

function FloorSlab({
  floorId,
  activeFloor,
  targetFloor,
  hoveredZone,
  onZoneHover,
}: {
  floorId: string;
  activeFloor: string;
  targetFloor: string;
  hoveredZone: FloorZone | null;
  onZoneHover: (zone: FloorZone | null) => void;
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

  const { w, d } = data.slab;
  const wallH = 0.28;

  return (
    <group ref={groupRef} position={[0, meta.elevation, 0]}>
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[w, 0.2, d]} />
        <meshStandardMaterial
          color={isActive ? 0x2a3340 : 0x1a2030}
          transparent
          opacity={isActive ? 1 : 0.35}
          metalness={0.15}
          roughness={0.78}
        />
      </mesh>

      {isActive && (
        <>
          <mesh position={[0, 0.02, -d / 2 + 0.06]}>
            <boxGeometry args={[w - 0.4, 0.04, 0.1]} />
            <meshStandardMaterial color={0x3d4a5c} roughness={0.8} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.02, d / 2 - 0.06]}>
            <boxGeometry args={[w - 0.4, 0.04, 0.1]} />
            <meshStandardMaterial color={0x3d4a5c} roughness={0.8} metalness={0.1} />
          </mesh>
        </>
      )}

      {[
        { x: 0, z: -d / 2, sx: w, sz: 0.12 },
        { x: 0, z: d / 2, sx: w, sz: 0.12 },
        { x: -w / 2, z: 0, sx: 0.12, sz: d },
        { x: w / 2, z: 0, sx: 0.12, sz: d },
      ].map((wall, i) => (
        <RoundedBox
          key={i}
          args={[wall.sx, wallH, wall.sz]}
          radius={0.02}
          smoothness={2}
          position={[wall.x, wallH / 2, wall.z]}
        >
          <meshStandardMaterial
            color={isActive ? 0x4a5568 : 0x2d3748}
            transparent
            opacity={isActive ? 0.45 : 0.15}
            roughness={0.85}
            metalness={0.05}
          />
        </RoundedBox>
      ))}

      {data.zones.map((zone) => (
        <ZoneBlock
          key={zone.name}
          zone={zone}
          isActive={isActive}
          isHovered={hoveredZone?.name === zone.name}
          onHover={onZoneHover}
        />
      ))}

      {data.zones.map((zone) => (
        <ZoneMarker
          key={`${zone.name}-icon`}
          zone={zone}
          isActive={isActive}
          isHovered={hoveredZone?.name === zone.name}
          onHover={onZoneHover}
        />
      ))}
    </group>
  );
}

function BuildingScene({
  activeFloor,
  hoveredZone,
  onZoneHover,
}: {
  activeFloor: string;
  hoveredZone: FloorZone | null;
  onZoneHover: (zone: FloorZone | null) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.48} />
      <directionalLight position={[12, 18, 10]} intensity={0.65} color="#e8edf4" />
      <directionalLight position={[-10, 10, -6]} intensity={0.18} color="#8ba4c4" />
      <pointLight position={[0, 8, 0]} intensity={0.2} color="#9ab0cc" distance={30} />

      {FLOOR_META.map((f) => (
        <FloorSlab
          key={f.id}
          floorId={f.id}
          activeFloor={activeFloor}
          targetFloor={activeFloor}
          hoveredZone={hoveredZone}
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
  onZoneHover: (zone: FloorZone | null) => void;
}) {
  const [hoveredZone, setHoveredZone] = useState<FloorZone | null>(null);

  const handleHover = (zone: FloorZone | null) => {
    setHoveredZone(zone);
    onZoneHover(zone);
  };

  return (
    <div className="h-[560px] w-full">
      <Canvas
        camera={{ position: [22, 18, 22], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <BuildingScene
          activeFloor={activeFloor}
          hoveredZone={hoveredZone}
          onZoneHover={handleHover}
        />
      </Canvas>
    </div>
  );
}
