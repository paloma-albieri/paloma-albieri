'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { MathUtils, type Group, type Mesh } from 'three';
import { ChevronRight } from 'lucide-react';
import type { InteractiveObjectDef, PanelContent } from '@/lib/universe/types';
import { gameScene } from '@/lib/universe/gameScenes';
import { AssetSlot } from '../assets/AssetSlot';
import { useUniverse } from '../state/store';
import styles from '../ui/universe.module.css';

/** Acima disso, em pixels, o gesto é navegação de câmera e não clique. */
const DRAG_THRESHOLD = 8;

export function InteractiveObject({ def, children }: { def: InteractiveObjectDef; children: ReactNode }) {
  const inner = useRef<Group>(null);
  const marker = useRef<Mesh>(null);
  const eggStart = useRef({ nonce: 0, at: 0 });
  const lift = useRef(0);
  const hovered = useUniverse((s) => s.hovered === def.id);
  const egg = useUniverse((s) => (s.egg?.objectId === def.id ? s.egg : null));
  const reduced = useUniverse((s) => s.reducedMotion);
  const setHovered = useUniverse((s) => s.setHovered);
  const interact = useUniverse((s) => s.interact);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 0.1);
    if (marker.current) {
      marker.current.position.y = def.markerY + (reduced ? 0 : Math.sin(t * 2.4 + def.position[0]) * 0.07);
      if (!reduced) marker.current.rotation.y = t * 1.2;
      marker.current.scale.setScalar(MathUtils.damp(marker.current.scale.x, hovered ? 1.7 : 1, 12, dt));
    }
    if (!inner.current) return;
    let hop = 0;
    let wiggle = 0;
    let spin = 0;
    if (egg && !reduced) {
      if (eggStart.current.nonce !== egg.nonce) eggStart.current = { nonce: egg.nonce, at: t };
      const age = t - eggStart.current.at;
      const fade = Math.max(0, 1 - age / 1.2);
      if (egg.fx === 'hop') hop = Math.abs(Math.sin(age * 8)) * 0.35 * fade;
      if (egg.fx === 'spin') spin = Math.PI * 6 * (1 - (1 - Math.min(age / 2.6, 1)) ** 3);
      if (egg.fx === 'wiggle') wiggle = Math.sin(age * 26) * 0.045 * fade;
    }
    lift.current = MathUtils.damp(lift.current, hovered && def.animation === 'lift' && !reduced ? 0.12 : 0, 12, dt);
    inner.current.position.y = lift.current + hop;
    inner.current.rotation.z = wiggle;
    inner.current.rotation.y = spin;
  });

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta <= DRAG_THRESHOLD) interact(def);
  };

  return (
    <group position={def.position} rotation={def.rotation} scale={def.scale ?? 1} name={def.id}>
      <group ref={inner}><AssetSlot id={def.model}>{children}</AssetSlot></group>
      {/* Área de clique: não é desenhada, mas o raycaster a atinge. */}
      <mesh
        position={def.hitArea.offset}
        visible={false}
        onClick={onClick}
        onPointerOver={(event) => { event.stopPropagation(); if (event.pointerType === 'mouse') setHovered(def.id); }}
        onPointerOut={() => { const s = useUniverse.getState(); if (s.hovered === def.id && !s.entering) setHovered(null); }}
      >
        <boxGeometry args={def.hitArea.size} />
      </mesh>
      <mesh ref={marker} position={[0, def.markerY, 0]}>
        <octahedronGeometry args={[0.13]} />
        <meshBasicMaterial color={hovered ? '#F2C230' : '#FFF6E0'} toneMapped={false} />
      </mesh>
      {(hovered || egg) && (
        // Balão de fala fica à frente dos controles da sala (z-index 5): o "Saiba mais" não pode ficar escondido.
        <Html position={[0, def.markerY + 0.35, 0]} center zIndexRange={egg ? [6, 6] : [4, 0]} style={{ pointerEvents: 'none' }}>
          {egg
            ? <Speech key={egg.nonce} name={def.name} text={egg.text} next={egg.next} />
            : <div className={styles.label}><strong>{def.name}</strong><span>{def.hint}</span></div>}
        </Html>
      )}
    </group>
  );
}

/**
 * Balão de fala. Nas salas com jogo vira caixa de diálogo de jogo: nome na plaquinha,
 * texto que aparece letra a letra e a setinha de continuar. Com movimento reduzido, o texto vem inteiro.
 */
function Speech({ name, text, next }: { name: string; text: string; next?: PanelContent }) {
  const openPanel = useUniverse((s) => s.openPanel);
  const game = useUniverse((s) => gameScene(s.readyScene) !== undefined);
  const reduced = useUniverse((s) => s.reducedMotion);
  const typing = game && !reduced;
  const [shown, setShown] = useState(typing ? 0 : text.length);
  useEffect(() => {
    if (!typing) return;
    const timer = window.setInterval(() => setShown((count) => {
      if (count >= text.length) { window.clearInterval(timer); return count; }
      return count + 1;
    }), 14);
    return () => window.clearInterval(timer);
  }, [typing, text]);
  if (!game) return <div className={styles.speech}>{text}</div>;
  const done = shown >= text.length;
  return (
    <div className={`${styles.speech} ${styles.dialogue}`} data-done={done || undefined}>
      <span className={styles.speaker}>{name}</span>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">{text.slice(0, shown)}<span className={styles.ghost}>{text.slice(shown)}</span></span>
      {next && (
        // A cena 3D fica fora da árvore de acessibilidade; pelo teclado, a lista "O que tem aqui" abre o pop-up direto.
        <button type="button" tabIndex={-1} className={styles.more} onClick={() => openPanel(next)}>
          Saiba mais <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
