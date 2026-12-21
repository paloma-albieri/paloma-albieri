'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { Vec3 } from '@/lib/universe/types';

type Fonts = { display: string; body: string; mono: string };
export type Draw2D = (ctx: CanvasRenderingContext2D, width: number, height: number, fonts: Fonts) => void;

/** Placas, telas e quadros: plano com textura desenhada em canvas 2D. `draw` deve ser estável. */
export function CanvasPlane({ draw, size: [width, height], position, rotation, resolution = 200, glow = false }: {
  draw: Draw2D; size: [number, number]; position: Vec3; rotation?: Vec3; resolution?: number; glow?: boolean;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return map;
  }, [width, height, resolution]);

  useEffect(() => {
    let active = true;
    const paint = () => {
      const canvas = texture.image as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');
      if (!ctx || !active) return;
      const css = getComputedStyle(document.documentElement);
      const font = (name: string, fallback: string) => [css.getPropertyValue(name).trim(), fallback].filter(Boolean).join(', ');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      draw(ctx, canvas.width, canvas.height, {
        display: font('--font-cormorant', 'Georgia, serif'),
        body: font('--font-inter', 'Arial, sans-serif'),
        mono: font('--font-jetbrains', 'monospace')
      });
      texture.needsUpdate = true;
    };
    paint();
    document.fonts?.ready.then(paint).catch(() => undefined);
    return () => { active = false; };
  }, [draw, texture]);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      {glow ? <meshBasicMaterial map={texture} toneMapped={false} transparent /> : <meshStandardMaterial map={texture} roughness={0.8} transparent />}
    </mesh>
  );
}
