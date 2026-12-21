import * as THREE from 'three';
import type { MaterialKind } from './PartBuilder';

/** Materiais únicos do blockout, compartilhados por todas as cenas. */
export const materials: Record<MaterialKind, THREE.Material> = {
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }),
  satin: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.05 }),
  glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, transparent: true, opacity: 0.34, depthWrite: false }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
};
