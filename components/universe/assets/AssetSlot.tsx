'use client';

import { Suspense, useMemo, type ReactNode } from 'react';
import { useGLTF } from '@react-three/drei';
import type { Mesh } from 'three';
import { asset } from './manifest';

/**
 * Ponto de troca entre blockout e GLB: basta preencher `src` no manifesto.
 * O blockout (children) continua visível enquanto o GLB carrega.
 */
export function AssetSlot({ id, children }: { id: string; children: ReactNode }) {
  const { src } = asset(id);
  if (!src) return <>{children}</>;
  return <Suspense fallback={children}><GlbModel src={src} /></Suspense>;
}

function GlbModel({ src }: { src: string }) {
  // Draco desligado para não buscar o decodificador em CDN externo; meshopt vem embutido.
  const { scene } = useGLTF(src, false, true);
  const model = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((node) => {
      if (/^(COL|WALK|ENTRY|INTERACT)_/.test(node.name)) { node.visible = false; return; }
      if ((node as Mesh).isMesh) { node.castShadow = true; node.receiveShadow = true; }
    });
    return copy;
  }, [scene]);
  return <primitive object={model} />;
}
