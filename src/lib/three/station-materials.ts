import * as THREE from "three";

export const stationMaterials = {
  stone: new THREE.MeshStandardMaterial({ color: 0xf0dcc0, roughness: 0.58, metalness: 0.08 }),
  stoneMid: new THREE.MeshStandardMaterial({ color: 0xe2c9a4, roughness: 0.62, metalness: 0.1 }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0xc9ae86, roughness: 0.68, metalness: 0.08 }),
  trim: new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.28, metalness: 0.22 }),
  glass: new THREE.MeshStandardMaterial({
    color: 0x6a90c8,
    roughness: 0.12,
    metalness: 0.65,
    transparent: true,
    opacity: 0.82,
    emissive: 0xffb56a,
    emissiveIntensity: 0.62,
  }),
  door: new THREE.MeshStandardMaterial({
    color: 0x1a2f55,
    roughness: 0.4,
    metalness: 0.35,
    emissive: 0x101828,
    emissiveIntensity: 0.35,
  }),
  gold: new THREE.MeshStandardMaterial({
    color: 0xe8c56a,
    roughness: 0.22,
    metalness: 0.88,
    emissive: 0x7a5218,
    emissiveIntensity: 0.45,
  }),
  dome: new THREE.MeshStandardMaterial({
    color: 0x2f5a48,
    roughness: 0.35,
    metalness: 0.55,
    emissive: 0x0d2a1c,
    emissiveIntensity: 0.2,
  }),
  wood: new THREE.MeshStandardMaterial({ color: 0xc8ab84, roughness: 0.72, metalness: 0.04 }),
  floorA: new THREE.MeshStandardMaterial({ color: 0xd8dde6, roughness: 0.16, metalness: 0.35 }),
  floorB: new THREE.MeshStandardMaterial({ color: 0x343c4c, roughness: 0.2, metalness: 0.28 }),
  ceiling: new THREE.MeshStandardMaterial({ color: 0xf2f5fa, roughness: 0.42, metalness: 0.04 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x171c26, roughness: 0.7, metalness: 0.18 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xb8c0cc, roughness: 0.28, metalness: 0.85 }),
  muralCool: new THREE.MeshStandardMaterial({ color: 0x7e96b4, roughness: 0.88, emissive: 0x203040, emissiveIntensity: 0.15 }),
  muralWarm: new THREE.MeshStandardMaterial({ color: 0xb89672, roughness: 0.88, emissive: 0x402814, emissiveIntensity: 0.12 }),
  light: new THREE.MeshBasicMaterial({ color: 0xfff4e4 }),
  blue: new THREE.MeshStandardMaterial({
    color: 0x1e4dff,
    roughness: 0.3,
    metalness: 0.45,
    emissive: 0x1238c8,
    emissiveIntensity: 0.85,
  }),
  screen: new THREE.MeshStandardMaterial({
    color: 0x0a0e16,
    roughness: 0.35,
    metalness: 0.4,
    emissive: 0x1a62ff,
    emissiveIntensity: 0.55,
  }),
  asphalt: new THREE.MeshStandardMaterial({ color: 0x0d1016, roughness: 0.96 }),
  red: new THREE.MeshBasicMaterial({ color: 0xc0392b }),
  neon: new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.4,
    roughness: 0.2,
    metalness: 0.1,
  }),
};

export function box(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  return mesh;
}
