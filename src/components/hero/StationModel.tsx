"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { stationMaterials as mat } from "@/lib/three/station-materials";

function CheckerFloor({
  cols,
  rows,
  tileW,
  tileD,
  ox,
  oy,
  oz,
}: {
  cols: number;
  rows: number;
  tileW: number;
  tileD: number;
  ox: number;
  oy: number;
  oz: number;
}) {
  const [meshA, meshB] = useMemo(() => {
    const geo = new THREE.BoxGeometry(tileW, 0.1, tileD);
    let countA = 0;
    let countB = 0;
    for (let z = 0; z < rows; z++) {
      for (let x = 0; x < cols; x++) {
        if ((x + z) % 2) countA++;
        else countB++;
      }
    }
    const a = new THREE.InstancedMesh(geo, mat.floorA, countA);
    const b = new THREE.InstancedMesh(geo, mat.floorB, countB);
    const dummy = new THREE.Object3D();
    let ia = 0;
    let ib = 0;
    for (let z = 0; z < rows; z++) {
      for (let x = 0; x < cols; x++) {
        dummy.position.set(ox + x * tileW, oy, oz - z * tileD);
        dummy.updateMatrix();
        if ((x + z) % 2) a.setMatrixAt(ia++, dummy.matrix);
        else b.setMatrixAt(ib++, dummy.matrix);
      }
    }
    a.instanceMatrix.needsUpdate = true;
    b.instanceMatrix.needsUpdate = true;
    return [a, b];
  }, [cols, rows, tileW, tileD, ox, oy, oz]);

  return (
    <group>
      <primitive object={meshA} />
      <primitive object={meshB} />
    </group>
  );
}

function Facade() {
  const bayXs = [-12, -9, -6, -3, 0, 3, 6, 9, 12];

  return (
    <group>
      <mesh geometry={new THREE.BoxGeometry(32, 11.2, 2.6)} material={mat.stone} position={[0, 5.6, 0]} />
      <mesh geometry={new THREE.BoxGeometry(32.6, 0.42, 2.95)} material={mat.stoneDark} position={[0, 11.25, 0]} />
      <mesh geometry={new THREE.BoxGeometry(32.3, 0.5, 2.7)} material={mat.trim} position={[0, 0.35, 0.12]} />
      <mesh geometry={new THREE.BoxGeometry(4.5, 11.2, 3.6)} material={mat.stoneMid} position={[-16.2, 5.6, -0.5]} />
      <mesh geometry={new THREE.BoxGeometry(4.5, 11.2, 3.6)} material={mat.stoneMid} position={[16.2, 5.6, -0.5]} />

      {bayXs.map((x, i) => {
        const isCenter = Math.abs(x) <= 3;
        return (
          <group key={x}>
            <mesh geometry={new THREE.BoxGeometry(0.48, 10.2, 0.75)} material={mat.stoneDark} position={[x - 1.35, 5.3, 1.25]} />
            <mesh geometry={new THREE.BoxGeometry(0.48, 10.2, 0.75)} material={mat.stoneDark} position={[x + 1.35, 5.3, 1.25]} />
            <mesh
              geometry={new THREE.BoxGeometry(2.2, 3.9, 0.32)}
              material={isCenter ? mat.door : mat.glass}
              position={[x, 2.25, 1.32]}
            />
            <mesh geometry={new THREE.BoxGeometry(0.85, 1.9, 0.22)} material={mat.glass} position={[x - 0.5, 6.55, 1.32]} />
            <mesh geometry={new THREE.BoxGeometry(0.85, 1.9, 0.22)} material={mat.glass} position={[x + 0.5, 6.55, 1.32]} />
            <mesh geometry={new THREE.BoxGeometry(1.5, 1.1, 0.2)} material={mat.glass} position={[x, 9.05, 1.32]} />
            {i === 4 && <mesh geometry={new THREE.BoxGeometry(3.6, 5, 2)} material={mat.door} position={[0, 2.6, 0.25]} />}
          </group>
        );
      })}

      {/* Clock tower */}
      <group>
        <mesh geometry={new THREE.BoxGeometry(4.6, 5.8, 4.6)} material={mat.stone} position={[0, 14, -0.15]} />
        <mesh geometry={new THREE.BoxGeometry(5, 0.35, 5)} material={mat.stoneDark} position={[0, 16.95, -0.15]} />
        <mesh geometry={new THREE.BoxGeometry(3.6, 3.4, 3.6)} material={mat.stoneMid} position={[0, 18.7, -0.15]} />
        <mesh geometry={new THREE.CylinderGeometry(1.15, 1.45, 1.1, 14)} material={mat.stoneDark} position={[0, 21, -0.15]} />
        <mesh
          geometry={new THREE.SphereGeometry(1.25, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2)}
          material={mat.dome}
          position={[0, 21.55, -0.15]}
        />
        <mesh geometry={new THREE.BoxGeometry(0.1, 3.5, 0.1)} material={mat.gold} position={[0, 23.5, -0.15]} />
        <mesh geometry={new THREE.SphereGeometry(0.14, 10, 10)} material={mat.gold} position={[0, 25.3, -0.15]} />
      </group>

      {/* Neon signs */}
      <mesh geometry={new THREE.BoxGeometry(9.5, 0.95, 0.16)} material={mat.neon} position={[-7.2, 12.45, 1.4]} />
      <mesh geometry={new THREE.BoxGeometry(7.2, 0.95, 0.16)} material={mat.neon} position={[6.5, 12.45, 1.4]} />
    </group>
  );
}

function MainHall() {
  const hallLen = 40;
  const hallW = 17;
  const hallH = 10.2;

  return (
    <group position={[0, 0, -22]}>
      <CheckerFloor cols={9} rows={20} tileW={1.85} tileD={1.85} ox={-7.4} oy={0.05} oz={10} />
      <mesh geometry={new THREE.BoxGeometry(0.45, hallH, hallLen)} material={mat.stone} position={[-hallW / 2, hallH / 2, 0]} />
      <mesh geometry={new THREE.BoxGeometry(0.45, hallH, hallLen)} material={mat.stone} position={[hallW / 2, hallH / 2, 0]} />
      <mesh geometry={new THREE.BoxGeometry(0.1, 2.6, 30)} material={mat.muralCool} position={[-hallW / 2 + 0.5, 6.4, 0]} />
      <mesh geometry={new THREE.BoxGeometry(0.1, 2.6, 30)} material={mat.muralWarm} position={[hallW / 2 - 0.5, 6.4, 0]} />
      <mesh geometry={new THREE.BoxGeometry(hallW, hallH, 0.5)} material={mat.stone} position={[0, hallH / 2, -hallLen / 2]} />
      <mesh geometry={new THREE.CylinderGeometry(2.55, 2.75, 1.15, 36)} material={mat.metal} position={[0, 0.58, 1]} />
      <mesh geometry={new THREE.CylinderGeometry(2.65, 2.65, 0.12, 36)} material={mat.trim} position={[0, 1.2, 1]} />
      <mesh geometry={new THREE.TorusGeometry(2.55, 0.18, 12, 48)} material={mat.light} position={[0, 2.7, 1]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={new THREE.BoxGeometry(7.5, 2.2, 0.2)} material={mat.screen} position={[-4.5, 5.5, 8]} />
      <mesh geometry={new THREE.CircleGeometry(0.5, 5)} material={mat.red} position={[0, 8.5, -hallLen / 2 + 0.45]} />
    </group>
  );
}

function TechConcourse() {
  return (
    <group position={[0, 0, -48]}>
      <CheckerFloor cols={10} rows={12} tileW={1.7} tileD={1.7} ox={-7.65} oy={0.05} oz={8} />
      <mesh geometry={new THREE.BoxGeometry(18, 11, 0.5)} material={mat.stone} position={[0, 5.5, -10]} />
      <mesh geometry={new THREE.BoxGeometry(18, 0.4, 22)} material={mat.dark} position={[0, 10.3, 0]} />
      <mesh geometry={new THREE.BoxGeometry(12, 1.5, 0.25)} material={mat.screen} position={[0, 2.2, -9.5]} />
      <mesh geometry={new THREE.BoxGeometry(1.35, 9.2, 0.4)} material={mat.dark} position={[-4.2, 4.7, 1]} />
      <mesh geometry={new THREE.BoxGeometry(1.35, 9.2, 0.4)} material={mat.dark} position={[4.2, 4.7, 1]} />
      <mesh geometry={new THREE.BoxGeometry(1.15, 8.6, 0.08)} material={mat.blue} position={[-4.2, 4.7, 1.22]} />
      <mesh geometry={new THREE.BoxGeometry(1.15, 8.6, 0.08)} material={mat.blue} position={[4.2, 4.7, 1.22]} />
    </group>
  );
}

export function StationModel() {
  return (
    <group>
      <mesh geometry={new THREE.BoxGeometry(70, 0.18, 56)} material={mat.asphalt} position={[0, -0.09, 10]} />
      <mesh
        geometry={new THREE.CircleGeometry(22, 48)}
        material={new THREE.MeshBasicMaterial({ color: 0x1a140c, transparent: true, opacity: 0.55 })}
        position={[0, 0.01, 12]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {[-12, -5, 5, 12].map((x) => (
        <group key={x} position={[x, 0, 16]}>
          <mesh geometry={new THREE.BoxGeometry(0.35, 0.18, 0.35)} material={mat.dark} position={[0, 0.1, 0]} />
          <mesh geometry={new THREE.BoxGeometry(0.12, 3.4, 0.12)} material={mat.metal} position={[0, 1.8, 0]} />
          <mesh geometry={new THREE.SphereGeometry(0.22, 8, 8)} material={mat.light} position={[0, 3.5, 0]} />
        </group>
      ))}

      <group position={[0, 0, 8]}>
        <mesh geometry={new THREE.BoxGeometry(10, 0.12, 5.5)} material={mat.trim} position={[0, 0.06, 0]} />
        <mesh geometry={new THREE.BoxGeometry(10.2, 0.14, 5.8)} material={mat.trim} position={[0, 4.35, 0.2]} />
      </group>

      <Facade />
      <mesh geometry={new THREE.BoxGeometry(0.55, 5.2, 9)} material={mat.stoneDark} position={[-2.5, 2.7, -4]} />
      <mesh geometry={new THREE.BoxGeometry(0.55, 5.2, 9)} material={mat.stoneDark} position={[2.5, 2.7, -4]} />
      <mesh geometry={new THREE.BoxGeometry(5.6, 0.5, 9)} material={mat.stoneDark} position={[0, 5.35, -4]} />
      <MainHall />
      <TechConcourse />
    </group>
  );
}

export function StationLighting() {
  return (
    <>
      <ambientLight color={0x6a7898} intensity={0.32} />
      <hemisphereLight color={0x152238} groundColor={0x080604} intensity={0.58} />
      <directionalLight color={0xffe0b4} intensity={1.15} position={[5, 18, 20]} />
      <directionalLight color={0x5e7fff} intensity={0.28} position={[-16, 7, -2]} />
      {[-12, 0, 12].map((x) => (
        <spotLight
          key={x}
          color={0xffc98a}
          intensity={3.6}
          distance={40}
          angle={Math.PI / 4.2}
          penumbra={0.5}
          position={[x, 0.6, 10]}
          target-position={[x * 0.35, 7, 0]}
        />
      ))}
      <mesh geometry={new THREE.SphereGeometry(95, 16, 10)}>
        <meshBasicMaterial color={0x04060d} side={THREE.BackSide} />
      </mesh>
    </>
  );
}
