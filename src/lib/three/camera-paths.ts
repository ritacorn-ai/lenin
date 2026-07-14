import * as THREE from "three";

export const CAMERA_PATH = new THREE.CatmullRomCurve3([
  // Stage 1 — Facade approach
  new THREE.Vector3(0, 7.2, 48),
  new THREE.Vector3(0, 6.4, 38),
  new THREE.Vector3(0, 5.6, 28),
  // Stage 2 — Entrance
  new THREE.Vector3(0, 4.6, 18),
  new THREE.Vector3(0, 3.4, 10),
  new THREE.Vector3(0, 2.9, 4),
  // Stage 3 — Central hall
  new THREE.Vector3(0, 2.75, -2),
  new THREE.Vector3(0.2, 3.2, -10),
  new THREE.Vector3(-0.1, 3.8, -18),
  // Stage 4 — Interior scale reveal
  new THREE.Vector3(0.15, 4.2, -26),
  new THREE.Vector3(0, 4.8, -34),
  new THREE.Vector3(0.1, 5.4, -42),
  // Stage 5 — Rise upward
  new THREE.Vector3(0, 7.5, -38),
  new THREE.Vector3(0, 10.2, -32),
  new THREE.Vector3(0, 13.5, -24),
  // Stage 6 — Transition out
  new THREE.Vector3(0, 16.8, -14),
  new THREE.Vector3(0, 19.5, -4),
  new THREE.Vector3(0, 22, 6),
]);

export const LOOK_PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 12, 8),
  new THREE.Vector3(0, 10.5, 2),
  new THREE.Vector3(0, 8.5, -2),
  new THREE.Vector3(0, 6, -4),
  new THREE.Vector3(0, 4.5, -6),
  new THREE.Vector3(0, 5.5, -10),
  new THREE.Vector3(0, 7.2, -14),
  new THREE.Vector3(0, 8.5, -20),
  new THREE.Vector3(0, 9.2, -28),
  new THREE.Vector3(0, 10, -36),
  new THREE.Vector3(0, 11.5, -40),
  new THREE.Vector3(0, 13, -38),
  new THREE.Vector3(0, 14.5, -30),
  new THREE.Vector3(0, 16, -20),
  new THREE.Vector3(0, 17, -10),
  new THREE.Vector3(0, 18, 0),
  new THREE.Vector3(0, 19, 8),
]);

export const HERO_STAGES = [
  { id: "approach", label: "Approach", range: [0, 0.17] },
  { id: "entrance", label: "Entrance", range: [0.17, 0.33] },
  { id: "hall", label: "Central Hall", range: [0.33, 0.5] },
  { id: "interior", label: "Interior", range: [0.5, 0.67] },
  { id: "ascent", label: "Ascent", range: [0.67, 0.83] },
  { id: "transition", label: "Transition", range: [0.83, 1] },
] as const;

export function applyCameraAtProgress(
  progress: number,
  camera: THREE.PerspectiveCamera,
  target = new THREE.Vector3(),
) {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  const pos = new THREE.Vector3();
  CAMERA_PATH.getPointAt(t, pos);
  LOOK_PATH.getPointAt(t, target);

  const stage = getHeroStage(t);
  const sway =
    stage.id === "approach" ? 0.14 :
    stage.id === "hall" ? 0.06 :
    stage.id === "ascent" ? 0.04 :
    stage.id === "transition" ? 0.02 : 0.08;

  pos.x += Math.sin(t * Math.PI * 3) * sway;
  pos.y += Math.cos(t * Math.PI * 1.5) * (sway * 0.5);

  camera.position.copy(pos);
  camera.lookAt(target);
  camera.fov = THREE.MathUtils.lerp(40, 52, t > 0.67 ? (t - 0.67) / 0.33 : 0);
  camera.updateProjectionMatrix();
}

export function getHeroStage(progress: number) {
  return HERO_STAGES.find(
    (s) => progress >= s.range[0] && progress < s.range[1],
  ) ?? HERO_STAGES[HERO_STAGES.length - 1];
}
