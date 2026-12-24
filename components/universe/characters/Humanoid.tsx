'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, type Group } from 'three';
import { hairStyles, type HairId } from '@/lib/universe/hair';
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
  /** Traços da Paloma: cabelo comprido com pontas, sobrancelhas, argolas e colar. */
  paloma?: { tips: string; blazer?: string };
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
      <group ref={head} position={[0, 0.68, 0]}><Blockout draw={parts.head} /></group>
      <group ref={armL} position={[0.27, 0.7, 0]}><Blockout draw={parts.arm} /></group>
      <group ref={armR} position={[-0.27, 0.7, 0]}><Blockout draw={parts.arm} /></group>
      <group ref={legL} position={[0.11, 0.34, 0]}><Blockout draw={parts.leg} /></group>
      <group ref={legR} position={[-0.11, 0.34, 0]}><Blockout draw={parts.leg} /></group>
    </group>
  );
}

/**
 * Proporção de bonequinho de vinil: cabeça quase do tamanho do corpo, corpo curto,
 * mãozinhas redondas, olhos baixos e afastados com brilho, bochecha rosada e boquinha pequena.
 */
function drawings(look: Look) {
  const SKIN_SHADE = '#F2A3A0';
  return {
    torso(b: PartBuilder) {
      b.box([0.46, 0.43, 0.32], { at: [0, 0.32, 0], color: look.top, r: 0.15 });
      b.box([0.42, 0.14, 0.3], { at: [0, 0.29, 0], color: look.pants, r: 0.07 });
      if (look.paloma?.blazer) {
        const { blazer } = look.paloma;
        // Blazer aberto sobre a blusa preta
        for (const side of [-1, 1]) {
          b.box([0.17, 0.46, 0.36], { at: [side * 0.17, 0.27, 0], color: blazer, r: 0.08 });
          b.box([0.07, 0.24, 0.03], { at: [side * 0.08, 0.5, 0.175], color: '#3A322D', rot: [0, 0, side * -0.3], r: 0.012 });
        }
        b.box([0.44, 0.46, 0.1], { at: [0, 0.28, -0.14], color: blazer, r: 0.05 });
        b.ball(0.022, { at: [0, 0.62, 0.17], color: '#D9B468', mat: 'satin', seg: 8 });
      }
      if (look.hood) {
        b.torus(0.15, 0.055, { at: [0, 0.75, -0.04], color: look.top, rot: [Math.PI / 2, 0, 0] });
        b.box([0.24, 0.12, 0.04], { at: [0, 0.42, 0.155], color: '#185A4B', r: 0.02 });
      }
      if (look.bag) {
        b.box([0.12, 0.22, 0.24], { at: [0.3, 0.3, 0.02], color: look.bag, r: 0.05 });
        b.box([0.035, 0.52, 0.36], { at: [0, 0.3, 0], color: look.bag, rot: [0, 0, 0.62] });
      }
    },
    head(b: PartBuilder) {
      // Medidas a partir do CENTRO da cabeça; as bolas do PartBuilder são posicionadas pela base.
      const h = centered(b, 0.376);
      h.ball(0.4, { at: [0, 0, 0.02], color: look.skin, scale: [1.08, 0.94, 0.98], seg: 28 });
      h.ball(0.43, { at: [0, 0.14, -0.12], color: look.hair, scale: [1.1, 0.95, 0.95], seg: 26 });
      // Rostinho: olhos com brilho, bochechas e boquinha
      for (const side of [-1, 1]) {
        h.ball(0.05, { at: [side * 0.15, -0.03, 0.385], color: '#2B1E1A', scale: [0.85, 1.2, 0.5], mat: 'satin', seg: 14 });
        h.ball(0.017, { at: [side * 0.15 + 0.016, 0, 0.41], color: '#FFFFFF', seg: 8 });
        h.ball(0.065, { at: [side * 0.26, -0.13, 0.31], color: SKIN_SHADE, scale: [1, 0.6, 0.35], seg: 12 });
        if (!look.paloma) h.ball(0.07, { at: [side * 0.43, -0.03, 0.02], color: look.skin, scale: [0.6, 1, 0.8], seg: 10 });
      }
      h.torus(0.032, 0.011, { at: [0, -0.15, 0.385], color: '#B5474A', rot: [0, 0, Math.PI], arc: Math.PI });
      if (look.paloma) {
        const { tips } = look.paloma;
        // Franja cortina repartida no meio, com uma mecha de cada lado do rosto
        for (const side of [-1, 1]) {
          h.ball(0.27, { at: [side * 0.17, 0.27, 0.13], color: look.hair, scale: [0.95, 0.6, 1], rot: [0, 0, side * -0.45], seg: 18 });
          h.ball(0.1, { at: [side * 0.29, 0.1, 0.3], color: look.streak ?? look.hair, scale: [0.8, 1.9, 0.5], rot: [0, 0, side * 0.35], seg: 12 });
          h.box([0.1, 0.025, 0.02], { at: [side * 0.15, 0.085, 0.37], color: '#1F1716', rot: [0, 0, side * -0.12], r: 0.01 });
          h.box([0.045, 0.014, 0.014], { at: [side * 0.21, 0.0, 0.37], color: '#1F1716', rot: [0, 0, side * 0.5] });
          h.torus(0.045, 0.011, { at: [side * 0.37, -0.22, 0.15], color: '#D9B468', rot: [0, side * 0.7, 0], mat: 'satin' });
          // Mechas compridas na frente dos ombros, com as pontas coloridas
          h.box([0.15, 0.5, 0.14], { at: [side * 0.35, -0.6, 0.12], color: look.streak ?? look.hair, rot: [0, 0, side * 0.08], r: 0.065 });
          h.box([0.15, 0.24, 0.14], { at: [side * 0.37, -0.8, 0.13], color: tips, rot: [0, 0, side * 0.08], r: 0.065 });
        }
        // Cabelo comprido nas costas, terminando nas pontas
        h.box([0.84, 0.72, 0.3], { at: [0, -0.62, -0.2], color: look.hair, r: 0.14 });
        for (const x of [-0.27, -0.09, 0.09, 0.27]) h.box([0.2, 0.32, 0.24], { at: [x, -0.86 - Math.abs(x) * 0.15, -0.2], color: tips, rot: [0, 0, x * 0.5], r: 0.09 });
      } else {
        // Franja em mechas arredondadas
        for (const x of [-0.27, -0.13, 0, 0.13, 0.27]) h.ball(0.13, { at: [x, 0.22 - Math.abs(x) * 0.18, 0.3], color: look.streak ?? look.hair, scale: [1, 1.3, 0.6], seg: 12 });
        if (!look.bun) h.box([0.74, 0.42, 0.26], { at: [0, -0.3, -0.2], color: look.hair, r: 0.12 });
        for (const side of [-1, 1]) h.box([0.09, 0.08, 0.02], { at: [side * 0.15, 0.08, 0.37], color: '#2B211C', r: 0.01 });
      }
      if (look.bun) h.ball(0.17, { at: [0, 0.5, -0.1], color: look.hair, seg: 16 });
      if (look.headphones) {
        h.torus(0.47, 0.04, { at: [0, 0.08, -0.02], color: look.headphones.band, arc: Math.PI, mat: 'satin' });
        for (const side of [-1, 1]) h.cyl(0.13, 0.13, 0.1, { at: [side * 0.47, 0, -0.02], color: look.headphones.cup, rot: [0, 0, Math.PI / 2], mat: 'satin' });
      }
    },
    arm(b: PartBuilder) {
      b.box([0.13, 0.28, 0.14], { at: [0, -0.28, 0], color: look.top, r: 0.06 });
      b.ball(0.085, { at: [0, -0.385, 0], color: look.skin, seg: 12 });
    },
    leg(b: PartBuilder) {
      b.box([0.16, 0.26, 0.18], { at: [0, -0.26, 0], color: look.pants, r: 0.06 });
      b.box([0.2, 0.13, 0.3], { at: [0, -0.34, 0.04], color: look.shoes, r: 0.06, mat: 'satin' });
    }
  };
}

type Options<K extends 'ball' | 'box' | 'torus' | 'cyl'> = Parameters<PartBuilder[K]> extends [...infer _, infer O] ? O : never;
const lift = (at: [number, number, number] | undefined, dy: number): [number, number, number] => [at?.[0] ?? 0, (at?.[1] ?? 0) + dy, at?.[2] ?? 0];

/** Atalho para desenhar com coordenadas relativas ao centro (`center` acima da origem). */
function centered(b: PartBuilder, center: number) {
  return {
    ball: (r: number, o: Options<'ball'>) => b.ball(r, { ...o, at: lift(o.at, center - r * (o.scale?.[1] ?? 1)) }),
    box: (size: [number, number, number], o: Options<'box'>) => b.box(size, { ...o, at: lift(o.at, center) }),
    torus: (r: number, tube: number, o: Options<'torus'>) => b.torus(r, tube, { ...o, at: lift(o.at, center) }),
    cyl: (top: number, bottom: number, height: number, o: Options<'cyl'>) => b.cyl(top, bottom, height, { ...o, at: lift(o.at, center) })
  };
}

/** Roupas da Paloma. O cabelo vem da fase escolhida no espelho. */
export const palomaOutfits = {
  blazer: { top: '#14100E', pants: '#1E1815', shoes: '#14100E', blazer: '#221C19' },
  /** Avatar "Sites" do protótipo: moletom verde e tênis amarelo. */
  moletom: { top: '#1E6B5A', pants: '#4C63C9', shoes: '#F2C230', hood: true, headphones: { band: '#083B32', cup: '#F2C230' } }
} satisfies Record<string, Omit<Look, 'skin' | 'hair' | 'paloma'> & { blazer?: string }>;

export function palomaLook(outfit: keyof typeof palomaOutfits, hairId: HairId): Look {
  const { hair, streak, tips } = hairStyles.find((item) => item.id === hairId) ?? hairStyles[0];
  const { blazer, ...clothes }: Omit<Look, 'skin' | 'hair' | 'paloma'> & { blazer?: string } = palomaOutfits[outfit];
  return { ...clothes, skin: '#E6B68F', hair, streak, paloma: { tips, blazer } };
}
export const visitorLook: Look = { skin: '#D9A07A', hair: '#5A3524', top: '#E2856E', pants: '#F0E4CD', shoes: '#7A4A32', bun: true, bag: '#86602B' };
export const conciergeLook: Look = { skin: '#E3B38C', hair: '#3A2620', top: '#7A1226', pants: '#3B2A20', shoes: '#2B211C', bun: true };
export const labLook: Look = { skin: '#B97C56', hair: '#2A1D18', top: '#E8CF9A', pants: '#3E5A54', shoes: '#F3ECDF' };
