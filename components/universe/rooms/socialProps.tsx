'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group, type PointLight } from 'three';
import { Blockout } from '../assets/Model';
import { useUniverse } from '../state/store';
import { drawClapArm, drawClapper, drawCompass, drawNeedle, drawRingLight, drawSpeaker } from './socialModels';

/** Muda a cada clique no objeto enquanto a fala dele está na tela; 0 = quieto. */
const useClick = (id: string) => useUniverse((s) => (s.egg?.objectId === id ? s.egg.nonce : 0));

/** Bússola: a agulha dá voltas e para em outra direção. */
export function Compass() {
  const needle = useRef<Group>(null);
  const click = useClick('bussola');
  const seen = useRef(0);
  const goal = useRef(0.6);
  useFrame((_, delta) => {
    if (!needle.current) return;
    if (click && seen.current !== click) { seen.current = click; if (!useUniverse.getState().reducedMotion) goal.current += Math.PI * 5.3; }
    needle.current.rotation.y = MathUtils.damp(needle.current.rotation.y, goal.current, 2.2, Math.min(delta, 0.1));
  });
  return (
    <>
      <Blockout draw={drawCompass} />
      <group position={[0, 0.72, 0]} rotation={[0, Math.PI / 4, 0]}>
        <group rotation={[0.42, 0, 0]}><group ref={needle} position={[0, 0.25, 0]}><Blockout draw={drawNeedle} /></group></group>
      </group>
    </>
  );
}

const REST = 0.28;

/** Claquete: a régua sobe, bate e volta. */
export function Clapper() {
  const arm = useRef<Group>(null);
  const click = useClick('claquete');
  const start = useRef({ click: 0, at: 0 });
  useFrame(({ clock }, delta) => {
    if (!arm.current) return;
    if (click && start.current.click !== click) start.current = { click, at: clock.elapsedTime };
    const age = clock.elapsedTime - start.current.at;
    const still = !start.current.click || useUniverse.getState().reducedMotion || age > 0.9;
    const goal = still ? REST : age < 0.35 ? 0.75 : 0;
    arm.current.rotation.z = MathUtils.damp(arm.current.rotation.z, goal, goal === 0 ? 40 : 10, Math.min(delta, 0.1));
  });
  return (
    <>
      <Blockout draw={drawClapper} />
      <group position={[-0.5, 0, 0.35]} rotation={[0, 0.25, 0]}><group ref={arm} position={[-0.5, 1.42, 0]} rotation={[0, 0, REST]}><Blockout draw={drawClapArm} /></group></group>
    </>
  );
}

/** Ring light: a luz fica forte no clique. A luz existe sempre para não recompilar os materiais. */
export function RingLight() {
  const light = useRef<PointLight>(null);
  const lit = useClick('ring-light') > 0;
  useFrame((_, delta) => {
    if (!light.current) return;
    const goal = lit ? 34 : useUniverse.getState().home.lights ? 4 : 0;
    light.current.intensity = MathUtils.damp(light.current.intensity, goal, 6, Math.min(delta, 0.1));
  });
  return <><Blockout draw={drawRingLight} /><pointLight ref={light} position={[0, 2.06, 0.4]} color="#FFE9C8" intensity={4} distance={7} /></>;
}

/** Caixa de som: pulsa enquanto a música toca. */
export function Speaker() {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const { home: { music }, reducedMotion } = useUniverse.getState();
    group.current.scale.setScalar(music && !reducedMotion ? 1 + Math.abs(Math.sin(clock.elapsedTime * 5.2)) * 0.045 : 1);
  });
  return <group ref={group}><Blockout draw={drawSpeaker} /></group>;
}
