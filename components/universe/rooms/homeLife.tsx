'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, Color, MathUtils, type Group, type Mesh, type MeshBasicMaterial, type PointLight } from 'three';
import type { SceneId, Vec3 } from '@/lib/universe/types';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import { Blockout } from '../assets/Model';
import type { PartBuilder } from '../assets/PartBuilder';
import { materials } from '../assets/materials';
import { Cat, type Coat } from '../characters/Cat';
import type { CharacterState } from '../characters/poses';
import { useUniverse } from '../state/store';

const step = (delta: number) => Math.min(delta, 0.1);

/** Os móveis chegam um a um, de cima, quando a sala abre. */
export function PopIn({ at, scene = 'quem', children }: { at: Vec3; scene?: SceneId; children: ReactNode }) {
  const group = useRef<Group>(null);
  const clock = useRef(0);
  const done = useRef(false);
  // Começa pelos fundos à esquerda e termina na frente.
  const delay = 0.15 + (at[0] + at[2] + 13) * 0.045;
  useFrame((_, delta) => {
    const node = group.current;
    if (!node || done.current) return;
    const { readyScene, reducedMotion } = useUniverse.getState();
    if (readyScene !== scene && !reducedMotion) return;
    clock.current += step(delta);
    const t = reducedMotion ? 1 : MathUtils.clamp((clock.current - delay) / 0.55, 0, 1);
    // Leve passada do tamanho final, como quem pousa a peça na maquete.
    const back = 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
    node.scale.setScalar(Math.max(back, 0.001));
    node.position.y = (1 - t) ** 2 * 1.6;
    if (t === 1) { done.current = true; node.scale.setScalar(1); node.position.y = 0; }
  });
  return <group ref={group} scale={0.001}>{children}</group>;
}

/** Ao apagar as luzes, tudo que brilha na casa (pisca-pisca, abajur, telas) também diminui. */
export function GlowDimmer() {
  const value = useRef(1);
  const material = materials.glow as MeshBasicMaterial;
  useEffect(() => () => { material.color.setScalar(1); }, [material]);
  useFrame((_, delta) => {
    const { lights } = useUniverse.getState().home;
    const goal = lights ? 1 : 0.42;
    if (value.current === goal) return;
    value.current = Math.abs(value.current - goal) < 0.003 ? goal : MathUtils.damp(value.current, goal, 5, step(delta));
    material.color.setScalar(value.current);
  });
  return null;
}

function drawPendant(b: PartBuilder) {
  b.cyl(0.012, 0.012, 1.5, { at: [0, 0.32, 0], color: '#2A1420' });
  b.cyl(0.07, 0.07, 0.1, { at: [0, 0.28, 0], color: '#5B0618', mat: 'satin' });
  b.cyl(0.1, 0.42, 0.3, { at: [0, 0, 0], color: '#8E1B32', mat: 'satin', seg: 24 });
  b.torus(0.42, 0.02, { at: [0, 0, 0], color: '#5B0618', rot: [Math.PI / 2, 0, 0] });
}

/** Luminária pendente com cone de luz. Acende forte de noite. */
export function Pendant({ position }: { position: Vec3 }) {
  const light = useRef<PointLight>(null);
  const bulb = useRef<MeshBasicMaterial>(null);
  const cone = useRef<MeshBasicMaterial>(null);
  const warm = useMemo(() => new Color('#FFD18A'), []);
  const off = useMemo(() => new Color('#5A2B36'), []);
  const level = useRef(-1);
  useFrame((_, delta) => {
    const { lights, night } = useUniverse.getState().home;
    const goal = lights ? (night ? 1 : 0.3) : 0;
    if (level.current === goal) return;
    level.current = level.current < 0 ? goal : MathUtils.damp(level.current, goal, 5, step(delta));
    if (Math.abs(level.current - goal) < 0.002) level.current = goal;
    const k = level.current;
    if (light.current) light.current.intensity = 2 + k * 22;
    bulb.current?.color.lerpColors(off, warm, Math.min(1, k * 3));
    if (cone.current) cone.current.opacity = k * 0.16;
  });
  return (
    <group position={position}>
      <Blockout draw={drawPendant} />
      <mesh position={[0, 0.02, 0]}>
        <sphereGeometry args={[0.11, 12, 8]} />
        <meshBasicMaterial ref={bulb} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <coneGeometry args={[1.35, 3, 28, 1, true]} />
        <meshBasicMaterial ref={cone} color="#FFD9A0" transparent opacity={0} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <pointLight ref={light} position={[0, -0.3, 0]} color="#FFC97A" intensity={8} distance={7.5} />
    </group>
  );
}

const drawNightSky: Draw2D = (ctx, w, h) => {
  ctx.save();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); ctx.clip();
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#1C2147');
  sky.addColorStop(1, '#4A3B6B');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF3D0';
  ctx.beginPath(); ctx.arc(w * 0.66, h * 0.36, w * 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#26285A';
  ctx.beginPath(); ctx.arc(w * 0.7, h * 0.33, w * 0.09, 0, Math.PI * 2); ctx.fill();
  for (const [x, y, r] of [[0.2, 0.25, 4], [0.35, 0.15, 3], [0.45, 0.42, 3], [0.15, 0.55, 2.5], [0.82, 0.6, 3], [0.55, 0.2, 2]]) {
    ctx.fillStyle = '#FFF8E6';
    ctx.beginPath(); ctx.arc(w * x, h * y, r * (w / 300), 0, Math.PI * 2); ctx.fill();
  }
  for (const [x, r, color] of [[0.15, 0.3, '#2E3B3A'], [0.8, 0.34, '#283433'], [0.48, 0.2, '#3A3050']] as const) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(w * x, h * 0.98, w * r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};

/** O céu da janela redonda escurece com a lua e as estrelas. */
export function NightWindow({ position, rotation, size }: { position: Vec3; rotation: Vec3; size: [number, number] }) {
  const group = useRef<Group>(null);
  const level = useRef(0);
  useFrame((_, delta) => {
    const goal = useUniverse.getState().home.night ? 1 : 0;
    if (!group.current || level.current === goal) return;
    level.current = Math.abs(level.current - goal) < 0.003 ? goal : MathUtils.damp(level.current, goal, 2.6, step(delta));
    group.current.visible = level.current > 0;
    group.current.traverse((node) => {
      const material = (node as Mesh).material as MeshBasicMaterial | undefined;
      if (material) material.opacity = level.current;
    });
  });
  return (
    <group ref={group} visible={false}>
      <CanvasPlane draw={drawNightSky} size={size} position={position} rotation={rotation} glow />
    </group>
  );
}

/** Pontinhos de luz no ar, só à noite. */
export function NightSparkles() {
  const night = useUniverse((s) => s.home.night);
  const reduced = useUniverse((s) => s.reducedMotion);
  return <Sparkles visible={night} count={40} scale={[13, 3.6, 10]} position={[0, 2, 0]} size={3.2} speed={reduced ? 0 : 0.25} color="#FFE2A8" opacity={0.8} />;
}

function drawNote(b: PartBuilder) {
  b.ball(0.07, { at: [0, 0, 0], color: '#5B0618', scale: [1.2, 0.85, 0.6], mat: 'satin' });
  b.box([0.022, 0.3, 0.022], { at: [0.075, 0.02, 0], color: '#5B0618' });
  b.box([0.12, 0.03, 0.022], { at: [0.13, 0.3, 0], color: '#5B0618', rot: [0, 0, -0.5] });
}

/** Notas musicais sobem da vitrola enquanto a música toca. */
export function MusicNotes({ position }: { position: Vec3 }) {
  const notes = useRef<(Group | null)[]>([]);
  const level = useRef(0);
  useFrame(({ clock }, delta) => {
    const { home: { music }, reducedMotion } = useUniverse.getState();
    level.current = MathUtils.damp(level.current, music && !reducedMotion ? 1 : 0, 4, step(delta));
    const t = clock.elapsedTime;
    notes.current.forEach((note, i) => {
      if (!note) return;
      const phase = (t * 0.32 + i / 5) % 1;
      note.visible = level.current > 0.02;
      note.position.set(Math.sin(phase * 6 + i * 2) * 0.35, 0.3 + phase * 2.4, Math.cos(phase * 4 + i) * 0.2);
      note.scale.setScalar(Math.sin(phase * Math.PI) * level.current * 2);
      note.rotation.z = Math.sin(t * 3 + i) * 0.3;
    });
  });
  return (
    <group position={position}>
      {[0, 1, 2, 3, 4].map((i) => <group key={i} ref={(node) => { notes.current[i] = node; }} visible={false}><Blockout draw={drawNote} /></group>)}
    </group>
  );
}

/** A Paloma balança no ritmo quando a vitrola toca. */
export function Groove({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  const level = useRef(0);
  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const { home: { music }, reducedMotion } = useUniverse.getState();
    level.current = MathUtils.damp(level.current, music && !reducedMotion ? 1 : 0, 4, step(delta));
    const t = clock.elapsedTime * 5.2;
    group.current.rotation.z = Math.sin(t) * 0.07 * level.current;
    group.current.position.y = Math.abs(Math.sin(t)) * 0.06 * level.current;
  });
  return <group ref={group}>{children}</group>;
}

const RUN = 3.4;
const STAY = 4.2;

interface CatRun { start: number; path: Vec3[]; lengths: number[]; total: number }

/**
 * Gato da casa que atende ao chamado: corre até a frente da Paloma, fica um pouco e volta.
 * `home` e `path` em coordenadas do mundo; `origin` e `turn` são os do objeto que o contém.
 */
export function HomeCat({ coat, home, path, origin, turn, scale = 1, sleep = false }: {
  coat: Coat; home: Vec3; path: Vec3[]; origin: Vec3; turn: number; scale?: number; sleep?: boolean;
}) {
  const group = useRef<Group>(null);
  const state = useRef<CharacterState>('idle');
  const run = useRef<CatRun | null>(null);
  const seen = useRef(useUniverse.getState().catCall);
  const [awake, setAwake] = useState(!sleep);

  const toLocal = (x: number, y: number, z: number): Vec3 => {
    const dx = x - origin[0];
    const dz = z - origin[2];
    const c = Math.cos(-turn);
    const s = Math.sin(-turn);
    return [dx * c + dz * s, y - origin[1], -dx * s + dz * c];
  };

  useFrame(({ clock }) => {
    const node = group.current;
    if (!node) return;
    const { catCall, reducedMotion } = useUniverse.getState();
    if (catCall !== seen.current) {
      seen.current = catCall;
      if (!run.current && !reducedMotion) {
        const points = [home, ...path];
        const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[2] - points[i][2]));
        run.current = { start: clock.elapsedTime, path: points, lengths, total: lengths.reduce((a, b) => a + b, 0) };
        if (sleep) setAwake(true);
      }
    }
    const trip = run.current;
    if (!trip) return;
    const age = clock.elapsedTime - trip.start;
    const travel = trip.total / RUN;
    // Ida, espera olhando para o visitante, volta.
    let distance: number;
    let back = false;
    if (age < travel) distance = age * RUN;
    else if (age < travel + STAY) distance = trip.total;
    else { distance = trip.total - (age - travel - STAY) * RUN; back = true; }
    if (back && distance <= 0) {
      run.current = null;
      node.position.set(0, 0, 0);
      node.rotation.y = 0;
      state.current = 'idle';
      if (sleep) setAwake(false);
      return;
    }
    let i = 0;
    let rest = distance;
    while (i < trip.lengths.length - 1 && rest > trip.lengths[i]) { rest -= trip.lengths[i]; i++; }
    const a = trip.path[i];
    const b = trip.path[i + 1];
    const k = trip.lengths[i] ? Math.min(rest / trip.lengths[i], 1) : 1;
    const x = a[0] + (b[0] - a[0]) * k;
    const z = a[2] + (b[2] - a[2]) * k;
    // Desce da cama ou da toca com um pulinho.
    const drop = Math.min(distance / 0.6, 1);
    const y = home[1] * (1 - drop) + Math.sin(drop * Math.PI) * 0.35 * (home[1] > 0 ? 1 : 0);
    const [lx, ly, lz] = toLocal(x, y, z);
    const [hx, hy, hz] = toLocal(...home);
    node.position.set(lx - hx, ly - hy, lz - hz);
    const moving = age < travel || back;
    const heading = moving ? Math.atan2((b[0] - a[0]) * (back ? -1 : 1), (b[2] - a[2]) * (back ? -1 : 1)) : Math.PI / 4;
    node.rotation.y = heading - turn;
    state.current = moving ? 'walk' : 'idle';
  });

  return <group ref={group} name={`corrida-${coat.fur}`}><group scale={scale}><Cat coat={coat} state={state} sleep={!awake} /></group></group>;
}
