'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group, type Mesh } from 'three';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { useUniverse } from '../state/store';

/** BLOCKOUT do robozinho: flutua, pisca e acena quando recebe o easter egg. */
export function Robot({ objectId }: { objectId: string }) {
  const body = useRef<Group>(null);
  const arm = useRef<Group>(null);
  const eyes = useRef<Mesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const waving = useUniverse((s) => s.egg?.objectId === objectId);
  useFrame(({ clock }, delta) => {
    const t = reduced ? 0 : clock.elapsedTime;
    if (body.current) {
      body.current.position.y = 0.16 + Math.sin(t * 2) * 0.05;
      body.current.rotation.y = Math.sin(t * 0.6) * 0.16;
    }
    if (arm.current) {
      const target = waving ? -2.5 + Math.sin(t * 10) * 0.35 : -0.2;
      arm.current.rotation.z = MathUtils.damp(arm.current.rotation.z, target, 10, Math.min(delta, 0.1));
    }
    if (eyes.current) eyes.current.scale.y = !reduced && t % 3.4 < 0.12 ? 0.1 : 1;
  });
  return (
    <>
      <Blockout draw={drawDock} />
      <group ref={body}>
        <Blockout draw={drawBody} />
        <mesh ref={eyes} position={[0, 1.08, 0.33]}>
          <boxGeometry args={[0.34, 0.12, 0.01]} />
          <meshBasicMaterial color="#8BF3D0" toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.08, 0.332]}><boxGeometry args={[0.15, 0.14, 0.012]} /><meshBasicMaterial color="#0B2A24" /></mesh>
        <group ref={arm} position={[-0.36, 0.66, 0]}><Blockout draw={drawArm} /></group>
        <group position={[0.36, 0.66, 0]} rotation={[0, 0, 0.2]}><Blockout draw={drawArm} /></group>
      </group>
    </>
  );
}

function drawDock(b: PartBuilder) {
  b.cyl(0.5, 0.56, 0.08, { at: [0, 0, 0], color: '#0E4A3C', mat: 'satin', seg: 32 });
  b.torus(0.4, 0.025, { at: [0, 0.09, 0], color: '#8BF3D0', rot: [Math.PI / 2, 0, 0], mat: 'glow' });
}
function drawBody(b: PartBuilder) {
  b.box([0.62, 0.52, 0.5], { at: [0, 0.18, 0], color: '#F6F1E4', r: 0.17, mat: 'satin' });
  b.box([0.3, 0.2, 0.04], { at: [0, 0.34, 0.235], color: '#CFE3D8', r: 0.02, mat: 'satin' });
  b.ball(0.035, { at: [-0.07, 0.4, 0.26], color: '#E2856E', mat: 'glow' });
  b.ball(0.035, { at: [0.07, 0.4, 0.26], color: '#F2C230', mat: 'glow' });
  b.box([0.8, 0.56, 0.6], { at: [0, 0.8, 0], color: '#F6F1E4', r: 0.2, mat: 'satin' });
  b.box([0.6, 0.36, 0.06], { at: [0, 0.89, 0.285], color: '#0B2A24', r: 0.1, mat: 'satin' });
  for (const side of [-1, 1]) b.cyl(0.1, 0.1, 0.09, { at: [side * 0.42, 1.03, 0], color: '#1E6B5A', rot: [0, 0, Math.PI / 2], mat: 'satin' });
  b.cyl(0.02, 0.02, 0.2, { at: [0, 1.35, 0], color: '#0E4A3C', mat: 'satin' });
  b.ball(0.065, { at: [0, 1.52, 0], color: '#F2C230', mat: 'glow' });
}
function drawArm(b: PartBuilder) {
  b.box([0.13, 0.34, 0.14], { at: [0, -0.32, 0], color: '#CFE3D8', r: 0.06, mat: 'satin' });
  b.ball(0.085, { at: [0, -0.44, 0], color: '#1E6B5A', mat: 'satin' });
}
