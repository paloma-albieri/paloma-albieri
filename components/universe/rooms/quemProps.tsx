'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group, type PointLight } from 'three';
import type { Vec3 } from '@/lib/universe/types';
import { Blockout } from '../assets/Model';
import { useUniverse } from '../state/store';
import { drawFridge, drawFridgeDoor, drawLampStand, drawRecord } from './quemModels';

/** true enquanto a fala do objeto está na tela. */
const useActive = (id: string) => useUniverse((s) => s.egg?.objectId === id);

/** A porta abre de verdade e mostra os doces. */
export function Fridge() {
  const door = useRef<Group>(null);
  const open = useActive('geladeira');
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame((_, delta) => {
    if (!door.current) return;
    const target = open ? -1.85 : 0;
    door.current.rotation.y = reduced ? target : MathUtils.damp(door.current.rotation.y, target, 6, Math.min(delta, 0.1));
  });
  return <><Blockout draw={drawFridge} /><group ref={door} position={[-0.53, 0, 0.44]}><Blockout draw={drawFridgeDoor} /></group></>;
}

/** Disco da vitrola: gira devagar e acelera com o clique. */
export function Record({ position }: { position: Vec3 }) {
  const disc = useRef<Group>(null);
  const clicked = useActive('toca-discos');
  const music = useUniverse((s) => s.home.music);
  const playing = clicked || music;
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame((_, delta) => { if (disc.current && !reduced) disc.current.rotation.y -= Math.min(delta, 0.1) * (playing ? 7 : 0.8); });
  return <group ref={disc} position={position}><Blockout draw={drawRecord} /></group>;
}

/** Abajur: a luz fica mais forte no clique. A luz existe sempre para não recompilar os materiais. */
export function FloorLamp() {
  const light = useRef<PointLight>(null);
  const lit = useActive('abajur');
  useFrame((_, delta) => { if (light.current) light.current.intensity = MathUtils.damp(light.current.intensity, lit ? 26 : 5, 6, Math.min(delta, 0.1)); });
  return <><Blockout draw={drawLampStand} /><pointLight ref={light} position={[0.2, 1.75, 0.2]} color="#FFC97A" intensity={5} distance={7} /></>;
}
