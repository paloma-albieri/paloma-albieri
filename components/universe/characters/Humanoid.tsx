'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { useUniverse } from '../state/store';
import { poseFor, type CharacterState } from './poses';

export interface Look {
  skin: string; hair: string; top: string; pants: string; shoes: string;
  /** Mechas frontais. */
  streak?: string;
  headphones?: { band: string; cup: string };
  hood?: boolean;
  bun?: boolean;
  bag?: string;
}

/**
 * BLOCKOUT articulado: tronco, cabeça, braços e pernas em juntas separadas.
 * O GLB final assume os mesmos estados como clipes de animação.
 */
export function Humanoid({ look, state }: { look: Look; state: MutableRefObject<CharacterState> }) {
  const body = useRef<Group>(null);
  const head = useRef<Group>(null);
  const armL = useRef<Group>(null);
  const armR = useRef<Group>(null);
  const legL = useRef<Group>(null);
  const legR = useRef<Group>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const parts = useMemo(() => drawings(look), [look]);

  useFrame(({ clock }, delta) => {
    if (!body.current || !head.current || !armL.current || !armR.current || !legL.current || !legR.current) return;
    const pose = poseFor(state.current, reduced ? 0 : clock.elapsedTime);
    const to = (from: number, target: number) => MathUtils.damp(from, target, 14, Math.min(delta, 0.1));
    body.current.position.y = to(body.current.position.y, pose.bob);
    body.current.rotation.x = to(body.current.rotation.x, pose.torso);
    head.current.rotation.x = to(head.current.rotation.x, pose.headX);
    head.current.rotation.y = to(head.current.rotation.y, pose.headY);
    armL.current.rotation.x = to(armL.current.rotation.x, pose.armL);
    armR.current.rotation.x = to(armR.current.rotation.x, pose.armR);
    armL.current.rotation.z = to(armL.current.rotation.z, pose.armLOut);
    armR.current.rotation.z = to(armR.current.rotation.z, -pose.armROut);
    legL.current.rotation.x = to(legL.current.rotation.x, pose.legL);
    legR.current.rotation.x = to(legR.current.rotation.x, pose.legR);
  });

  return (
    <group ref={body}>
      <Blockout draw={parts.torso} />
      <group ref={head} position={[0, 1.03, 0]}><Blockout draw={parts.head} /></group>
      <group ref={armL} position={[0.24, 0.94, 0]}><Blockout draw={parts.arm} /></group>
      <group ref={armR} position={[-0.24, 0.94, 0]}><Blockout draw={parts.arm} /></group>
      <group ref={legL} position={[0.12, 0.46, 0]}><Blockout draw={parts.leg} /></group>
      <group ref={legR} position={[-0.12, 0.46, 0]}><Blockout draw={parts.leg} /></group>
    </group>
  );
}

function drawings(look: Look) {
  return {
    torso(b: PartBuilder) {
      b.box([0.46, 0.58, 0.32], { at: [0, 0.44, 0], color: look.top, r: 0.13 });
      b.box([0.42, 0.18, 0.3], { at: [0, 0.4, 0], color: look.pants, r: 0.08 });
      if (look.hood) {
        b.torus(0.15, 0.055, { at: [0, 1, -0.02], color: look.top, rot: [Math.PI / 2, 0, 0] });
        b.box([0.26, 0.13, 0.04], { at: [0, 0.58, 0.15], color: '#185A4B', r: 0.02 });
      }
      if (look.bag) {
        b.box([0.12, 0.26, 0.24], { at: [0.29, 0.38, 0.02], color: look.bag, r: 0.05 });
        b.box([0.035, 0.72, 0.36], { at: [0, 0.42, 0], color: look.bag, rot: [0, 0, 0.62] });
      }
    },
    head(b: PartBuilder) {
      b.ball(0.31, { at: [0, 0, 0.02], color: look.skin, scale: [1, 0.96, 0.94], seg: 24 });
      b.ball(0.345, { at: [0, 0.03, -0.055], color: look.hair, scale: [1.03, 0.98, 0.95], seg: 22 });
      b.ball(0.3, { at: [0, 0.29, 0.075], color: look.hair, scale: [1.02, 0.55, 0.86], seg: 20 });
      if (look.bun) b.ball(0.15, { at: [0, 0.58, -0.08], color: look.hair });
      else b.box([0.56, 0.5, 0.22], { at: [0, -0.16, -0.17], color: look.hair, r: 0.1 });
      for (const side of [-1, 1]) {
        b.box([0.1, 0.46, 0.13], { at: [side * 0.29, -0.13, 0.1], color: look.streak ?? look.hair, r: 0.045 });
        b.ball(0.036, { at: [side * 0.11, 0.22, 0.295], color: '#2B211C', scale: [1, 1.35, 0.6], mat: 'satin' });
        b.ball(0.042, { at: [side * 0.185, 0.145, 0.262], color: '#F0A08F', scale: [1, 0.6, 0.5] });
      }
      b.torus(0.045, 0.011, { at: [0, 0.18, 0.31], color: '#A33B3B', rot: [0, 0, Math.PI], arc: Math.PI });
      if (look.headphones) {
        b.torus(0.375, 0.035, { at: [0, 0.3, -0.02], color: look.headphones.band, arc: Math.PI, mat: 'satin' });
        for (const side of [-1, 1]) b.cyl(0.12, 0.12, 0.1, { at: [side * 0.375, 0.24, -0.02], color: look.headphones.cup, rot: [0, 0, Math.PI / 2], mat: 'satin' });
      }
    },
    arm(b: PartBuilder) {
      b.box([0.14, 0.4, 0.15], { at: [0, -0.37, 0], color: look.top, r: 0.065 });
      b.ball(0.075, { at: [0, -0.48, 0], color: look.skin });
    },
    leg(b: PartBuilder) {
      b.box([0.17, 0.38, 0.19], { at: [0, -0.36, 0], color: look.pants, r: 0.06 });
      b.box([0.19, 0.12, 0.3], { at: [0, -0.46, 0.04], color: look.shoes, r: 0.055, mat: 'satin' });
    }
  };
}

/** Paleta do avatar "Sites" do protótipo: mechas rosa, moletom verde, tênis amarelo. */
export const palomaLook: Look = {
  skin: '#FFD9B3', hair: '#1F1C20', streak: '#F0648C', top: '#1E6B5A', pants: '#4C63C9', shoes: '#F2C230', hood: true,
  headphones: { band: '#083B32', cup: '#F2C230' }
};
export const visitorLook: Look = { skin: '#D9A07A', hair: '#5A3524', top: '#E2856E', pants: '#F0E4CD', shoes: '#7A4A32', bun: true, bag: '#86602B' };
export const conciergeLook: Look = { skin: '#E3B38C', hair: '#3A2620', top: '#7A1226', pants: '#3B2A20', shoes: '#2B211C', bun: true };
export const labLook: Look = { skin: '#B97C56', hair: '#2A1D18', top: '#E8CF9A', pants: '#3E5A54', shoes: '#F3ECDF' };
