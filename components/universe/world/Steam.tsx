'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, type InstancedMesh } from 'three';
import type { Vec3 } from '@/lib/universe/types';
import { useUniverse } from '../state/store';

/** Fumacinha do café quente e da chaminé. Com `objectId`, aumenta enquanto aquele objeto está em uso. */
export function Steam({ position, objectId, strength = 1 }: { position: Vec3; objectId?: string; strength?: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const boosted = useUniverse((s) => objectId !== undefined && s.egg?.objectId === objectId);
  const reduced = useUniverse((s) => s.reducedMotion);
  const dummy = useMemo(() => new Object3D(), []);
  const count = 7;
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = reduced ? 0.6 : clock.elapsedTime;
    const size = strength * (boosted ? 1.9 : 1);
    for (let i = 0; i < count; i++) {
      const phase = (t * 0.32 + i / count) % 1;
      dummy.position.set(Math.sin(phase * 5 + i) * 0.05 * size, phase * 0.62 * size, Math.cos(phase * 4 + i) * 0.03);
      dummy.scale.setScalar(Math.sin(phase * Math.PI) * 0.055 * size);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} position={position} frustumCulled={false}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#FFFDF8" transparent opacity={0.55} depthWrite={false} />
    </instancedMesh>
  );
}
