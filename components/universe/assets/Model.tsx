'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Vec3 } from '@/lib/universe/types';
import { materials } from './materials';
import { PartBuilder, type MaterialKind, type ModelGeometry } from './PartBuilder';

export type DrawModel = (builder: PartBuilder) => void;

/** `draw` precisa ter referência estável (função de módulo ou useMemo). */
function useBlockout(draw: DrawModel, seed = 7): ModelGeometry {
  const geometry = useMemo(() => {
    const builder = new PartBuilder(seed);
    draw(builder);
    return builder.build();
  }, [draw, seed]);
  useEffect(() => () => { Object.values(geometry).forEach((item) => item.dispose()); }, [geometry]);
  return geometry;
}

const kinds: MaterialKind[] = ['matte', 'satin', 'glass', 'glow'];
const solid = (kind: MaterialKind) => kind === 'matte' || kind === 'satin';

export function Blockout({ draw, seed }: { draw: DrawModel; seed?: number }) {
  const geometry = useBlockout(draw, seed);
  return (
    <>
      {kinds.map((kind) => geometry[kind] && (
        <mesh key={kind} geometry={geometry[kind]} material={materials[kind]} castShadow={solid(kind)} receiveShadow={solid(kind)} />
      ))}
    </>
  );
}

export interface Placement { at: Vec3; scale?: number; rotY?: number }

/** Mesmo modelo repetido muitas vezes com InstancedMesh. `placements` deve ser estável. */
export function InstancedBlockout({ draw, seed, placements, castShadow = true }: {
  draw: DrawModel; seed?: number; placements: Placement[]; castShadow?: boolean;
}) {
  const geometry = useBlockout(draw, seed);
  return (
    <>
      {kinds.map((kind) => {
        const item = geometry[kind];
        return item && <Instances key={kind} geometry={item} kind={kind} placements={placements} castShadow={castShadow && solid(kind)} />;
      })}
    </>
  );
}

function Instances({ geometry, kind, placements, castShadow }: {
  geometry: THREE.BufferGeometry; kind: MaterialKind; placements: Placement[]; castShadow: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    placements.forEach(({ at, scale = 1, rotY = 0 }, index) => {
      dummy.position.set(...at);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [placements]);
  return <instancedMesh ref={ref} args={[geometry, materials[kind], placements.length]} castShadow={castShadow} receiveShadow={solid(kind)} />;
}
