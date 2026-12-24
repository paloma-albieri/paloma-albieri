'use client';

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { Humanoid, palomaLook } from '../characters/Humanoid';
import type { CharacterState } from '../characters/poses';
import { useUniverse } from '../state/store';
import styles from './universe.module.css';

/** Gira devagar, para o cabelo aparecer de todos os lados. */
function Turn({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame((_, delta) => {
    if (group.current && !reduced) group.current.rotation.y += Math.min(delta, 0.1) * 0.7;
  });
  return <group ref={group} rotation={[0, 0.5, 0]}>{children}</group>;
}

/** A Paloma de perto, dentro do pop-up do espelho: muda junto com o cabelo escolhido e dá um tchauzinho. */
export function HairPreview() {
  const hair = useUniverse((s) => s.hair);
  const look = useMemo(() => palomaLook('blazer', hair), [hair]);
  const state = useRef<CharacterState>('idle');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    state.current = 'wave';
    const timer = window.setTimeout(() => { state.current = 'idle'; }, 1400);
    return () => window.clearTimeout(timer);
  }, [hair]);
  return (
    <div className={styles.hairPreview} aria-hidden="true">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0.95, 3.7], fov: 30 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.74, 0)}>
        <hemisphereLight args={['#FFF4EE', '#B9A0CF', 1.4]} />
        <directionalLight position={[2, 4, 3]} intensity={2.2} />
        <Turn><Humanoid look={look} state={state} /></Turn>
      </Canvas>
    </div>
  );
}
