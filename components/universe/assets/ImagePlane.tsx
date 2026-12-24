'use client';

import { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { photos } from '@/lib/universe/photos';
import type { Vec3 } from '@/lib/universe/types';

/** Imagens oficiais enviadas pela Paloma. `ratio` = largura ÷ altura do arquivo. */
export const brandImages = {
  kukki: { url: '/assets/universo/kukki-paper.webp', ratio: 1200 / 355 },
  inzaggi: { url: '/assets/universo/inzaggi.webp', ratio: 374 / 138 },
  allIn: { url: '/assets/universo/pokercat-all-in.webp', ratio: 1 },
  ...photos
} as const;

/** Imagem num plano, sempre na proporção original. `crop` = [início, altura] da faixa vertical visível, de 0 a 1 a partir do topo. */
export function ImagePlane({ image, width, position, rotation, crop = [0, 1] }: {
  image: keyof typeof brandImages; width: number; position: Vec3; rotation?: Vec3; crop?: readonly [number, number];
}) {
  const { url, ratio } = brandImages[image];
  const [top, share] = crop;
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let active = true;
    let loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().load(url, (map) => {
      if (!active) { map.dispose(); return; }
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      map.repeat.set(1, share);
      map.offset.set(0, 1 - top - share);
      loaded = map;
      setTexture(map);
      invalidate();
    }, undefined, () => undefined);
    return () => { active = false; loaded?.dispose(); };
  }, [url, top, share, invalidate]);

  if (!texture) return null;
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, (width / ratio) * share]} />
      <meshBasicMaterial map={texture} toneMapped={false} transparent />
    </mesh>
  );
}
