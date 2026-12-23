'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/** Relevo da face: borda dupla, serrilhado fino e o monograma PA. Cinza médio = plano; claro = alto. */
function faceRelief() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 26;
  ctx.beginPath(); ctx.arc(c, c, c * 0.93, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(c, c, c * 0.84, 0, Math.PI * 2); ctx.stroke();
  // Pontinhos entre as duas bordas.
  ctx.fillStyle = '#e8e8e8';
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(c + Math.cos(a) * c * 0.885, c + Math.sin(a) * c * 0.885, 5, 0, Math.PI * 2); ctx.fill();
  }
  const display = getComputedStyle(document.documentElement).getPropertyValue('--font-cormorant').trim() || 'Georgia, serif';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${size * 0.4}px ${display}`;
  ctx.fillText('PA', c, c * 1.04);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(c - 150, c + 200); ctx.lineTo(c + 150, c + 200); ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
}

/** Serrilhado da borda: listras verticais repetidas. */
function edgeRelief() {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 8;
  const ctx = canvas.getContext('2d')!;
  for (let x = 0; x < 512; x += 4) { ctx.fillStyle = x % 8 ? '#3a3a3a' : '#d0d0d0'; ctx.fillRect(x, 0, 4, 8); }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.set(4, 1);
  return texture;
}

const pointer = { x: 0, y: 0 };

function Coin({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const [face, edge] = useMemo(() => [faceRelief(), edgeRelief()], []);
  useEffect(() => {
    // O relevo usa a Cormorant: redesenha quando a fonte chega.
    document.fonts?.ready.then(() => {
      const fresh = faceRelief();
      (face.image as HTMLCanvasElement).getContext('2d')!.drawImage(fresh.image as HTMLCanvasElement, 0, 0);
      face.needsUpdate = true;
      fresh.dispose();
    }).catch(() => undefined);
    return () => { face.dispose(); edge.dispose(); };
  }, [face, edge]);

  const gold = { color: '#e4c27c', metalness: 1, roughness: 0.32, envMapIntensity: 1.25 };
  useFrame(({ clock, invalidate }) => {
    const g = group.current;
    if (!g) return;
    if (!animate) { g.rotation.set(0.12, -0.32, 0); g.position.y = 0; return; }
    const t = clock.getElapsedTime();
    if (start.current === null) start.current = t;
    // Entrada: a moeda cai girando e assenta (1,8 s); depois balança devagar e segue o mouse.
    const k = Math.min(1, (t - start.current) / 1.8);
    const ease = 1 - Math.pow(1 - k, 3);
    const sway = Math.sin(t * 0.55) * 0.28;
    g.position.y = (1 - ease) * 3.2 + Math.sin(t * 0.9) * 0.04 * ease;
    g.rotation.y = (1 - ease) * Math.PI * 4 + sway + pointer.x * 0.45 - 0.2;
    g.rotation.x = 0.1 + pointer.y * 0.25;
    invalidate();
  });

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1, 1, 0.13, 128, 1]} />
        <meshStandardMaterial attach="material-0" {...gold} bumpMap={edge} bumpScale={2} />
        <meshStandardMaterial attach="material-1" {...gold} bumpMap={face} bumpScale={3} />
        <meshStandardMaterial attach="material-2" {...gold} bumpMap={face} bumpScale={3} />
      </mesh>
    </group>
  );
}

/** Moeda dourada da abertura. Só desenha quando está na tela; parada com movimento reduzido. */
export default function HeroCoinCanvas({ animate, visible }: { animate: boolean; visible: boolean }) {
  useEffect(() => {
    if (!animate) return;
    const move = (event: PointerEvent) => {
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [animate]);

  return (
    <Canvas
      frameloop={animate && visible ? 'always' : 'demand'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 3.4], fov: 38 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      aria-hidden="true"
    >
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5} color="#fff3dc" position={[0, 3, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#a3824a" position={[0, -0.5, 5]} scale={[10, 10, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#e6dcec" position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#f0dee2" position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="circle" intensity={3} color="#ffffff" position={[1.5, 1.5, 4]} scale={1.4} />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 3, 4]} intensity={0.8} color="#fff1d6" />
      <Coin animate={animate} />
    </Canvas>
  );
}
