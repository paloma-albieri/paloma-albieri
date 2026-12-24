'use client';

import { useEffect, useRef } from 'react';
import { CameraControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import CameraControlsImpl from 'camera-controls';
import { Box3, MathUtils, Vector3 } from 'three';
import { findZone, gameScene } from '@/lib/universe/gameScenes';
import { objectDef } from '@/lib/universe/objects';
import type { SceneId, Vec3 } from '@/lib/universe/types';
import { useUniverse } from '../state/store';

interface View {
  target: Vec3;
  /** Largura e altura, em metros, que precisam caber na tela. */
  fit: [number, number];
  bounds: { min: Vec3; max: Vec3 };
  /** Zoom mínimo e máximo, relativos ao enquadramento. */
  zoom: [number, number];
}

const views: Record<SceneId, View> = {
  city: { target: [8.8, 1, 8.8], fit: [56, 42.5], bounds: { min: [-10, 0, -10], max: [29, 3, 29] }, zoom: [0.75, 5] },
  quem: { target: [0, 1.5, 0], fit: [19.4, 16.8], bounds: { min: [-6, 0, -5], max: [6, 2.5, 5] }, zoom: [0.8, 3.5] },
  social: { target: [0, 1.5, 0], fit: [17.4, 15.4], bounds: { min: [-5, 0, -4], max: [5, 2.5, 4] }, zoom: [0.8, 3.5] },
  sites: { target: [0, 1.6, 0], fit: [15.6, 14.4], bounds: { min: [-4.5, 0, -3.5], max: [4.5, 2.5, 3.5] }, zoom: [0.8, 3.5] },
  kukki: { target: [0, 1.5, 0], fit: [17.4, 15.4], bounds: { min: [-5, 0, -4], max: [5, 2.5, 4] }, zoom: [0.8, 3.5] },
  ugc: { target: [0, 1.5, 0], fit: [17.4, 15.4], bounds: { min: [-5, 0, -4], max: [5, 2.5, 4] }, zoom: [0.8, 3.5] },
  pokercat: { target: [0, 1.5, 0], fit: [17.4, 15.4], bounds: { min: [-5, 0, -4], max: [5, 2.5, 4] }, zoom: [0.8, 3.5] },
  inzaggi: { target: [0, 1.6, 0], fit: [15.6, 14.4], bounds: { min: [-4.5, 0, -3.5], max: [4.5, 2.5, 3.5] }, zoom: [0.8, 3.5] }
};
const rad = MathUtils.degToRad;
const AZIMUTH = rad(45);
const POLAR = rad(57);
const DISTANCE = 60;
const { ACTION } = CameraControlsImpl;

function eye([x, y, z]: Vec3, azimuth = AZIMUTH, polar = POLAR): Vec3 {
  const flat = Math.sin(polar) * DISTANCE;
  return [x + Math.sin(azimuth) * flat, y + Math.cos(polar) * DISTANCE, z + Math.cos(azimuth) * flat];
}

export function CameraRig({ scene }: { scene: SceneId }) {
  const controls = useRef<CameraControls>(null);
  const { width, height } = useThree((state) => state.size);
  const command = useUniverse((s) => s.cameraCommand);
  const entering = useUniverse((s) => s.entering);
  const reduced = useUniverse((s) => s.reducedMotion);
  const ready = useUniverse((s) => s.readyScene === scene);
  const zone = useUniverse((s) => (gameScene(scene) ? s.zone : null));
  const view = views[scene];
  const fitZoom = Math.min(width / view.fit[0], height / view.fit[1]);
  const framed = useRef<string | null>(null);

  /** Leva a câmera ao cantinho em foco ou à casa toda. */
  const frameZone = (animate: boolean) => {
    const api = controls.current;
    const spot = findZone(scene, useUniverse.getState().zone);
    if (!api || !spot) return false;
    // Em tela em pé, aceita cortar as laterais para o cantinho aparecer maior.
    const wide = width < height ? spot.fit[0] * 0.62 : spot.fit[0];
    const zoom = Math.min(Math.min(width / wide, height / spot.fit[1]), api.maxZoom);
    void api.setLookAt(...eye(spot.target, rad(spot.azimuth), rad(spot.polar)), ...spot.target, animate);
    void api.zoomTo(zoom, animate);
    return true;
  };

  // Enquadra a cena ao entrar nela e quando a tela muda de tamanho.
  useEffect(() => {
    const api = controls.current;
    if (!api) return;
    api.minZoom = fitZoom * view.zoom[0];
    api.maxZoom = fitZoom * view.zoom[1];
    api.setBoundary(new Box3(new Vector3(...view.bounds.min), new Vector3(...view.bounds.max)));
    if (frameZone(false)) return;
    void api.setLookAt(...eye(view.target), ...view.target, false);
    void api.zoomTo(fitZoom, false);
    // frameZone lê a tela atual; depende das mesmas medidas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitZoom, view]);

  // As salas com jogo abrem como uma maquete: a câmera desce girando até o enquadramento.
  useEffect(() => {
    const api = controls.current;
    if (!api || !ready || !gameScene(scene) || reduced) return;
    void api.setLookAt(...eye(view.target, rad(18), rad(47)), ...view.target, false);
    void api.zoomTo(fitZoom * 0.82, false);
    api.smoothTime = 0.9;
    void api.setLookAt(...eye(view.target), ...view.target, true);
    void api.zoomTo(fitZoom, true);
    const timer = window.setTimeout(() => { api.smoothTime = 0.25; }, 2600);
    return () => { window.clearTimeout(timer); api.smoothTime = 0.25; };
    // Só na chegada à cena.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, scene]);

  // Passeio pelos cantinhos da casa.
  useEffect(() => {
    const api = controls.current;
    if (!api || framed.current === zone) return;
    framed.current = zone;
    api.smoothTime = reduced ? 0.25 : 0.55;
    if (!frameZone(!reduced)) {
      void api.setLookAt(...eye(view.target), ...view.target, !reduced);
      void api.zoomTo(fitZoom, !reduced);
    }
    const timer = window.setTimeout(() => { api.smoothTime = 0.25; }, 1800);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zone]);


  useEffect(() => {
    const api = controls.current;
    if (!api || !command) return;
    if (command.type === 'reset') {
      void api.setLookAt(...eye(view.target), ...view.target, !reduced);
      void api.zoomTo(fitZoom, !reduced);
    } else {
      void api.zoomTo(api.camera.zoom * (command.type === 'in' ? 1.4 : 1 / 1.4), !reduced);
    }
    // Reage só a um novo comando, não a redimensionamentos.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [command]);

  // Aproximação cinematográfica até a porta.
  useEffect(() => {
    const api = controls.current;
    if (!api || !entering || scene !== 'city' || reduced) return;
    const { position: [x, , z], hitArea, scale = 1 } = objectDef('city', `predio-${entering}`);
    const door: Vec3 = [x, 1.6, z + (hitArea.size[2] / 2) * scale];
    api.smoothTime = 0.42;
    void api.setLookAt(...eye(door, rad(24), rad(66)), ...door, true);
    void api.zoomTo(fitZoom * 3.4, true);
    return () => { api.smoothTime = 0.25; };
  }, [entering, scene, reduced, fitZoom]);

  return (
    <CameraControls
      ref={controls}
      enabled={!entering}
      smoothTime={0.25}
      minPolarAngle={rad(46)}
      maxPolarAngle={rad(68)}
      minAzimuthAngle={AZIMUTH - rad(28)}
      maxAzimuthAngle={AZIMUTH + rad(28)}
      mouseButtons={{ left: ACTION.SCREEN_PAN, right: ACTION.ROTATE, middle: ACTION.ROTATE, wheel: ACTION.ZOOM }}
      touches={{ one: ACTION.TOUCH_SCREEN_PAN, two: ACTION.TOUCH_ZOOM, three: ACTION.TOUCH_ROTATE }}
    />
  );
}
