'use client';

import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Color, MathUtils, NeutralToneMapping, PMREMGenerator, Vector3, type DirectionalLight, type HemisphereLight } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { SceneId } from '@/lib/universe/types';
import { CameraRig } from './camera/CameraRig';
import { roomLoaders } from './rooms/loaders';
import { gameScene } from '@/lib/universe/gameScenes';
import { useUniverse, type Quality } from './state/store';

const scenes = { city: lazy(roomLoaders.city), quem: lazy(roomLoaders.quem), social: lazy(roomLoaders.social), sites: lazy(roomLoaders.sites), inzaggi: lazy(roomLoaders.inzaggi), pokercat: lazy(roomLoaders.pokercat), ugc: lazy(roomLoaders.ugc), kukki: lazy(roomLoaders.kukki) };

const pixelRatio: Record<Quality, number> = { low: 1, medium: 1.5, high: 2 };
const shadowMap: Record<Quality, number> = { low: 0, medium: 1024, high: 2048 };
const stepDown: Record<Quality, Quality> = { high: 'medium', medium: 'low', low: 'low' };

const moods = {
  city: { sky: '#FFF6E6', ground: '#B9C9A6', ambient: 1.35, sun: '#FFE2B8', sunPower: 2.6, sunAt: [9, 20, 13], center: [9.2, 0, 9.2], area: 34, environment: 0.34 },
  quem: { sky: '#FFF0EE', ground: '#C9A0B8', ambient: 1.25, sun: '#FFD9B0', sunPower: 2.3, sunAt: [6, 13, 9], area: 9, environment: 0.3 },
  social: { sky: '#FFF0EA', ground: '#D79C9C', ambient: 1.25, sun: '#FFDCC0', sunPower: 2.3, sunAt: [6, 13, 9], area: 10, environment: 0.3 },
  sites: { sky: '#FFF1DC', ground: '#8FAF9F', ambient: 1.15, sun: '#FFDDB0', sunPower: 2.1, sunAt: [6, 13, 9], area: 9, environment: 0.3 },
  inzaggi: { sky: '#FFF6E2', ground: '#D9B98C', ambient: 1.3, sun: '#FFE4B5', sunPower: 2.3, sunAt: [6, 13, 9], area: 9, environment: 0.3 },
  kukki: { sky: '#FFFAF2', ground: '#E8C6CF', ambient: 1.2, sun: '#FFE8D0', sunPower: 2.2, sunAt: [6, 13, 9], area: 10, environment: 0.3 },
  ugc: { sky: '#FFF6FA', ground: '#C3AEDB', ambient: 1.25, sun: '#FFE6D0', sunPower: 2.3, sunAt: [6, 13, 9], area: 10, environment: 0.3 },
  pokercat: { sky: '#FFEFE0', ground: '#8E6A86', ambient: 1.3, sun: '#FFD2A0', sunPower: 2.3, sunAt: [6, 13, 9], area: 10, environment: 0.35 }
} as const;

export default function UniverseCanvas({ scene, active, debug }: { scene: SceneId; active: boolean; debug: boolean }) {
  const quality = useUniverse((s) => s.quality);
  const setQuality = useUniverse((s) => s.setQuality);
  const setFailed = useUniverse((s) => s.setFailed);
  const setReady = useUniverse((s) => s.setReady);
  const [warm, setWarm] = useState<SceneId | null>(null);
  const Scene = scenes[scene];
  useEffect(() => () => setReady(null), [setReady]);

  return (
    <Canvas
      aria-hidden="true"
      orthographic
      camera={{ position: [35, 35, 35], near: 0.1, far: 160 }}
      shadows="soft"
      frameloop={active && warm === scene ? 'always' : 'never'}
      dpr={Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio, pixelRatio[quality])}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: NeutralToneMapping }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => { event.preventDefault(); setFailed(true); }, { once: true });
      }}
    >
      <PerformanceMonitor
        bounds={(refresh) => (refresh > 100 ? [50, 90] : [38, 57])}
        onDecline={() => setQuality(stepDown[useUniverse.getState().quality])}
      />
      <CameraRig scene={scene} />
      <Lights key={`${scene}-${quality}`} scene={scene} mapSize={shadowMap[quality]} />
      <Suspense fallback={null}>
        <Scene />
        <Warmup key={`warm-${scene}`} scene={scene} onDone={setWarm} />
        <SceneReady key={scene} scene={scene} />
      </Suspense>
      {debug && <DebugProbe />}
    </Canvas>
  );
}

function Lights({ scene, mapSize }: { scene: SceneId; mapSize: number }) {
  const { gl, scene: root } = useThree();
  const mood = moods[scene];
  const sun = useRef<DirectionalLight>(null);
  const sky = useRef<HemisphereLight>(null);
  const dark = useRef(0);
  const tones = useMemo(() => ({
    day: { sky: new Color(mood.sky), ground: new Color(mood.ground), sun: new Color(mood.sun) },
    night: { sky: new Color('#6F7FB8'), ground: new Color('#3B2C3F'), sun: new Color('#8FA3E0') }
  }), [mood]);

  // Nas salas com jogo, o interruptor de noite escurece tudo aos poucos.
  useFrame((_, delta) => {
    if (!gameScene(scene) || !sky.current || !sun.current) return;
    const { home: { night }, reducedMotion } = useUniverse.getState();
    const goal = night ? 1 : 0;
    if (dark.current === goal) return;
    dark.current = reducedMotion || Math.abs(dark.current - goal) < 0.002 ? goal : MathUtils.damp(dark.current, goal, 2.6, Math.min(delta, 0.1));
    const k = dark.current;
    sky.current.intensity = mood.ambient * (1 - 0.62 * k);
    sky.current.color.lerpColors(tones.day.sky, tones.night.sky, k);
    sky.current.groundColor.lerpColors(tones.day.ground, tones.night.ground, k);
    sun.current.intensity = mood.sunPower * (1 - 0.8 * k);
    sun.current.color.lerpColors(tones.day.sun, tones.night.sun, k);
    root.environmentIntensity = mood.environment * (1 - 0.6 * k);
  });

  // A sombra acompanha o centro da cena.
  const [cx, , cz] = 'center' in mood ? mood.center : [0, 0, 0];
  useEffect(() => {
    if (!sun.current) return;
    sun.current.target.position.set(cx, 0, cz);
    sun.current.target.updateMatrixWorld();
  }, [cx, cz]);

  // Reflexos suaves gerados localmente, sem baixar HDRI.
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = generator.fromScene(room, 0.04);
    root.environment = target.texture;
    root.environmentIntensity = mood.environment;
    return () => { root.environment = null; target.dispose(); room.dispose(); generator.dispose(); };
  }, [gl, root, mood]);

  return (
    <>
      <hemisphereLight ref={sky} args={[mood.sky, mood.ground, mood.ambient]} />
      <directionalLight
        ref={sun}
        position={[mood.sunAt[0] + cx, mood.sunAt[1], mood.sunAt[2] + cz]}
        color={mood.sun}
        intensity={mood.sunPower}
        castShadow={mapSize > 0}
        shadow-mapSize={[mapSize || 512, mapSize || 512]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.035}
        shadow-radius={5}
        shadow-camera-left={-mood.area}
        shadow-camera-right={mood.area}
        shadow-camera-top={mood.area}
        shadow-camera-bottom={-mood.area}
        shadow-camera-near={1}
        shadow-camera-far={90}
      />
      {scene === 'sites' && <pointLight position={[-4.6, 2.2, -3.6]} color="#FFC46B" intensity={5} distance={7} />}
      {scene === 'sites' && <pointLight position={[-0.9, 3.3, -3.9]} color="#FF9DB8" intensity={5} distance={5} />}
    </>
  );
}

/** Compila os shaders em segundo plano antes do primeiro quadro, sem travar a página. */
function Warmup({ scene, onDone }: { scene: SceneId; onDone: (scene: SceneId) => void }) {
  const { gl, scene: root, camera } = useThree();
  useEffect(() => {
    let live = true;
    const done = () => { if (live) onDone(scene); };
    gl.compileAsync(root, camera).then(done, done);
    return () => { live = false; };
  }, [gl, root, camera, scene, onDone]);
  return null;
}

/** Avisa a interface depois que a cena já apareceu de fato na tela. */
function SceneReady({ scene }: { scene: SceneId }) {
  const frames = useRef(0);
  const setReady = useUniverse((s) => s.setReady);
  useFrame(() => { if (++frames.current === 3) setReady(scene); });
  return null;
}

declare global {
  interface Window {
    __universe?: {
      /** Posição na tela (px, relativa à janela) do centro da área de clique. */
      locate: (id: string) => { x: number; y: number } | null;
      position: (name: string) => [number, number, number] | null;
      stats: () => { fps: number; calls: number; triangles: number; geometries: number; textures: number };
      zoom: () => number;
    };
  }
}

/** Ativado por ?debug=1. Usado na medição em aparelhos reais e pelos testes. */
function DebugProbe() {
  const { gl, scene, camera } = useThree();
  const vector = useMemo(() => new Vector3(), []);
  const fps = useRef(0);
  const last = useRef({ calls: 0, triangles: 0 });
  useFrame((_, delta) => {
    fps.current = fps.current ? fps.current * 0.95 + (1 / Math.max(delta, 1e-4)) * 0.05 : 1 / Math.max(delta, 1e-4);
    last.current = { calls: gl.info.render.calls, triangles: gl.info.render.triangles };
  });
  useEffect(() => {
    window.__universe = {
      locate(id) {
        const object = scene.getObjectByName(id);
        const hit = object?.children.find((child) => !child.visible);
        if (!hit) return null;
        hit.getWorldPosition(vector).project(camera);
        const box = gl.domElement.getBoundingClientRect();
        return { x: box.left + ((vector.x + 1) / 2) * box.width, y: box.top + ((1 - vector.y) / 2) * box.height };
      },
      position(name) { return scene.getObjectByName(name)?.getWorldPosition(vector).toArray() ?? null; },
      stats: () => ({ fps: Math.round(fps.current), ...last.current, geometries: gl.info.memory.geometries, textures: gl.info.memory.textures }),
      zoom: () => camera.zoom
    };
    return () => { delete window.__universe; };
  }, [gl, scene, camera, vector]);
  return null;
}
