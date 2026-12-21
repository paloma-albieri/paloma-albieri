'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, type Group, type InstancedMesh, type Mesh } from 'three';
import { byKey } from '@/lib/universe/establishments';
import { routes, type Route } from '@/lib/universe/navigation';
import { objectDef } from '@/lib/universe/objects';
import { AssetSlot } from '../assets/AssetSlot';
import { CanvasPlane, type Draw2D } from '../assets/CanvasPlane';
import { Blockout, InstancedBlockout, type Placement } from '../assets/Model';
import { seeded } from '../assets/PartBuilder';
import { InzaggiBuilding } from '../buildings/InzaggiBuilding';
import { PokerCatBuilding } from '../buildings/PokerCatBuilding';
import { QuemBuilding } from '../buildings/QuemBuilding';
import { ConciergeNpc, DiagnosticBoard, Reception } from '../buildings/Reception';
import { SitesBuilding } from '../buildings/SitesBuilding';
import { SocialBuilding } from '../buildings/SocialBuilding';
import { Cat, coats } from '../characters/Cat';
import { labLook, visitorLook, type Look } from '../characters/Humanoid';
import { WalkingCat, WalkingNpc } from '../characters/Npc';
import { InteractiveObject } from '../interactions/InteractiveObject';
import { useUniverse } from '../state/store';
import { drawBandstand, drawBike, drawBoat, drawBusStop, drawDucks, drawFlowerBed, drawParkPaths, drawPicnic, drawPlayground, drawRiver, drawRoseArch, drawStationery, RIVER_X } from './riverModels';
import { drawCar, drawLot, drawPond, drawTerraceTable } from './streetModels';
import { drawBench, drawBush, drawCart, drawCherry, drawFlower, drawFountain, drawGround, drawLamp, drawSignpost, drawTree } from './cityModels';

const PLAZA: [number, number] = [3.2, 3.2];

// Quadras: a casa, a praça e o lago; do outro lado da rua, os serviços; embaixo, as lojas e o parque; na beira do rio, o PokerCat e o café.
const trees: Placement[] = [
  { at: [-12.6, 0, -3], scale: 1.15 }, { at: [-12.8, 0, 1.4], scale: 0.95, rotY: 1 }, { at: [-12.4, 0, 8], scale: 1, rotY: 2 },
  { at: [0.4, 0, -12.6], scale: 1.1, rotY: 0.5 }, { at: [4.4, 0, -13.4], scale: 1, rotY: 2.4 }, { at: [-11.6, 0, -11.6], scale: 1.3, rotY: 1.7 },
  // Serviços e beira do rio
  { at: [25.4, 0, -4], scale: 0.85, rotY: 1.9 }, { at: [25.2, 0, 4.6], scale: 0.9, rotY: 0.2 }, { at: [32.9, 0, -9], scale: 0.7, rotY: 1.1 }, { at: [32.9, 0, 0.6], scale: 0.7, rotY: 2.3 },
  // Lojas e parque
  { at: [-13, 0, 17.4], scale: 0.85, rotY: 1.4 }, { at: [-13.4, 0, 24.6], scale: 0.9, rotY: 2.2 }, { at: [-0.6, 0, 17.8], scale: 0.85, rotY: 0.6 },
  { at: [-13.4, 0, 31.8], scale: 1, rotY: 0.9 }, { at: [0.6, 0, 32], scale: 0.85, rotY: 1.8 }, { at: [8.6, 0, 32], scale: 0.9, rotY: 0.4 },
  // PokerCat e café
  { at: [25.2, 0, 17], scale: 0.9, rotY: 0.3 }, { at: [17.2, 0, 31.8], scale: 0.95, rotY: 2 }, { at: [32.9, 0, 24.4], scale: 0.7, rotY: 0.7 }
];
const cherries: Placement[] = [
  { at: [-6.6, 0, -12.3], scale: 1.2 }, { at: [-2.4, 0, -12], scale: 1, rotY: 1.2 }, { at: [-12.7, 0, -7.4], scale: 1.1, rotY: 2.2 },
  { at: [2.2, 0, -10], scale: 0.85, rotY: 0.8 }, { at: [8, 0, -13], scale: 1.05, rotY: 3 }, { at: [-12.4, 0, 4.8], scale: 1.1, rotY: 0.4 },
  { at: [25.4, 0, 0.4], scale: 0.9, rotY: 0.5 }, { at: [25.4, 0, 8], scale: 0.9, rotY: 1.6 }, { at: [32.9, 0, -4.4], scale: 0.7, rotY: 2.6 }, { at: [32.9, 0, 6], scale: 0.7, rotY: 0.3 },
  { at: [-0.8, 0, 24.8], scale: 0.95, rotY: 0.9 }, { at: [8.6, 0, 24.6], scale: 0.8, rotY: 2.7 }, { at: [-2.6, 0, 32.3], scale: 0.95, rotY: 1.5 },
  { at: [17.4, 0, 25.6], scale: 0.85, rotY: 1.1 }, { at: [32.9, 0, 19], scale: 0.7, rotY: 1.9 }, { at: [32.9, 0, 30], scale: 0.7, rotY: 0.6 }
];
const lamps: Placement[] = [
  { at: [-1.7, 0, 0.4] }, { at: [8.3, 0, 0.4] }, { at: [8.3, 0, 8.3] }, { at: [-1.9, 0, 8.6] }, { at: [-10.3, 0, 0.9] }, { at: [7.6, 0, -7] },
  { at: [16, 0, -13.4] }, { at: [16, 0, -3.4] }, { at: [16, 0, 4.4] }, { at: [-10.4, 0, 16.4] }, { at: [-3.4, 0, 16.4] }, { at: [9.4, 0, 16.4] }, { at: [16.3, 0, 16.3] },
  { at: [26.4, 0, -8] }, { at: [26.4, 0, 6] }, { at: [26.4, 0, 20] }, { at: [20.6, 0, 31.2] }, { at: [-4.5, 0, 27.6] }, { at: [7.4, 0, 27.4] }
];
const bushes: Placement[] = [
  { at: [-10.9, 0, -8.4], scale: 1.1 }, { at: [-11, 0, -6.2] }, { at: [-10.9, 0, -4], scale: 0.9 }, { at: [1.4, 0, -7.8], scale: 0.8 },
  { at: [5.6, 0, -12], scale: 0.8 }, { at: [-10.9, 0, 3], scale: 0.9 }, { at: [-11, 0, 6.8] }, { at: [-4.2, 0, 7.6], scale: 0.8 },
  { at: [25, 0, -1.6], scale: 0.9 }, { at: [24.9, 0, 2.6], scale: 0.8 }, { at: [24.8, 0, 6.4], scale: 0.9 }, { at: [16.4, 0, -4.9], scale: 0.6 },
  { at: [-12.8, 0, 20.6], scale: 0.9 }, { at: [-0.4, 0, 20.4], scale: 0.9 }, { at: [-5.6, 0, 25.6], scale: 0.8 }, { at: [8.8, 0, 18], scale: 0.8 }, { at: [8.8, 0, 30.4], scale: 0.8 },
  { at: [16.5, 0, 20.4], scale: 0.7 }, { at: [25.2, 0, 20], scale: 0.9 }, { at: [20.4, 0, 25.2], scale: 0.6 }, { at: [16.6, 0, 29.8], scale: 0.8 }, { at: [-13.2, 0, 28.4], scale: 0.9 }
];
const benches: Placement[] = [
  { at: [0.1, 0, 6.1], rotY: 2.36 }, { at: [8.2, 0, 4.4], rotY: -Math.PI / 2 }, { at: [-7.6, 0, 8], rotY: Math.PI }, { at: [-10.9, 0, 4.9], rotY: Math.PI / 2 }, { at: [-0.8, 0, 19], rotY: -Math.PI / 2 },
  { at: [26.3, 0, -3.4], rotY: Math.PI / 2 }, { at: [26.3, 0, 2.4], rotY: Math.PI / 2 }, { at: [26.3, 0, 22], rotY: Math.PI / 2 }, { at: [-6.4, 0, 27.4], rotY: -0.6 }, { at: [3.4, 0, -11.6] }
];
const tables: Placement[] = [{ at: [22, 0, 29.3], rotY: 0.3 }, { at: [24.6, 0, 29.6], rotY: 1 }, { at: [25.9, 0, 27.2], rotY: 2.1 }];
const cars: Placement[] = [{ at: [11.5, 0, -7.4] }, { at: [13.3, 0, 24.8], rotY: Math.PI }, { at: [-6, 0, 13.3], rotY: Math.PI / 2 }, { at: [23.4, 0, 11.5], rotY: -Math.PI / 2 }];
const bikes: Placement[] = [{ at: [8.9, 0, 6.6], rotY: 0.4 }, { at: [20.6, 0, 30.2], rotY: 1.2 }, { at: [20.3, 0, 29.4], rotY: 1.4 }, { at: [16.6, 0, 3.9], rotY: 0.2 }];
const beds: Placement[] = [{ at: [5.4, 0, -7.9] }, { at: [2.9, 0, -8.2], scale: 0.8 }, { at: [18.4, 0, 16.6], scale: 0.7 }, { at: [22.6, 0, 16.6], scale: 0.7 }];

/** Quem passeia pelas ruas. Em aparelhos fracos aparecem só os primeiros. */
const strangers: { route: Route; look: Look }[] = [
  { route: routes.eastSidewalk, look: { ...labLook, top: '#7A9CC6', pants: '#4A3517', bag: '#86602B' } },
  { route: routes.crosser, look: { ...visitorLook, hair: '#2A1D18', top: '#E9B65F', pants: '#3E5A54', skin: '#8F5B3E' } },
  { route: routes.shopSidewalk, look: { ...visitorLook, hair: '#B5673A', top: '#8E6FB0', pants: '#F0E4CD', skin: '#F2CBA8', bun: false } },
  { route: routes.southSidewalk, look: { ...labLook, hair: '#6B6460', top: '#C9694E', pants: '#3B2A20' } },
  { route: routes.riverWalk, look: { ...labLook, hair: '#7A4A2E', top: '#EE97A8', pants: '#3E5A54' } },
  { route: routes.promenade, look: { ...visitorLook, hair: '#2A1D18', top: '#FAF1DF', pants: '#7A2436', skin: '#C98F68', bun: false } },
  { route: routes.parkWalk, look: { ...visitorLook, hair: '#1F1C20', top: '#5E9684', pants: '#4C5A78', skin: '#E3B38C' } }
];

function scatter(seed: number, count: number, areas: [x: number, z: number, w: number, d: number][]): Placement[] {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const [x, z, w, d] = areas[i % areas.length];
    return { at: [x + (random() - 0.5) * w, 0, z + (random() - 0.5) * d], scale: 0.7 + random() * 0.6, rotY: random() * 6 };
  });
}
const flowers = scatter(12, 360, [[-12.6, 0, 2, 18], [3.6, -10.4, 5, 2.6], [-5, -11.4, 11, 3], [25, 2, 1.6, 12], [-7.6, 7.6, 6, 1.4], [-1, 21, 2, 7], [-9, 24.9, 7, 1], [20.4, 24.7, 5, 1.4], [32.8, -4, 0.8, 18], [32.8, 24, 0.8, 16], [-10, 32, 7, 1.4], [4, 32, 8, 1.4], [23, 32.2, 8, 1]]);

export default function City() {
  const quality = useUniverse((state) => state.quality);
  return (
    <>
      <AssetSlot id="city.plaza"><Blockout draw={drawGround} seed={5} /></AssetSlot>
      <group position={[PLAZA[0], 0.02, PLAZA[1]]}>
        <AssetSlot id="prop.fountain"><Blockout draw={drawFountain} /></AssetSlot>
        <FountainWater />
      </group>
      <InstancedBlockout draw={drawTree} placements={trees} seed={3} />
      <InstancedBlockout draw={drawCherry} placements={cherries} seed={8} />
      <InstancedBlockout draw={drawLamp} placements={lamps} />
      <InstancedBlockout draw={drawBush} placements={bushes} seed={4} />
      <InstancedBlockout draw={drawBench} placements={benches} />
      <InstancedBlockout draw={drawTerraceTable} placements={tables} />
      <InstancedBlockout draw={drawCar} placements={cars} />
      <InstancedBlockout draw={drawBike} placements={bikes} />
      <InstancedBlockout draw={drawFlowerBed} placements={beds} seed={6} />
      <Blockout draw={drawRiver} seed={15} />
      <Blockout draw={drawParkPaths} seed={9} />
      <Boat />
      <group position={[5.4, 0, -9.6]} rotation={[0, Math.PI / 2, 0]}><Blockout draw={drawRoseArch} seed={2} /></group>
      <group position={[8.4, 0, -12]} rotation={[0, Math.PI / 2, 0]}><Blockout draw={drawBusStop} /></group>
      <group position={[-9.6, 0, 29]}><Blockout draw={drawPlayground} /></group>
      <group position={[4.4, 0, 28.6]}><Blockout draw={drawBandstand} /></group>
      <group position={[-1.2, 0.01, 28.2]} rotation={[0, 0.4, 0]}><Blockout draw={drawPicnic} /></group>
      <group position={[-7.6, 0, 5]}><Blockout draw={drawPond} seed={4} /></group>
      <InstancedBlockout draw={drawFlower} placements={flowers} castShadow={false} />
      <group position={[23, 0, 26.6]} rotation={[0, 0.15, 0]}>
        <AssetSlot id="prop.coffee-cart"><Blockout draw={drawCart} /></AssetSlot>
        <CanvasPlane draw={drawCoffeeSign} size={[1.5, 0.4]} position={[0, 0.72, 0.665]} />
      </group>
      <Petals />

      <InteractiveObject def={objectDef('city', 'predio-sites')}><SitesBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'predio-quem')}><QuemBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'predio-social')}><SocialBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'predio-inzaggi')}><InzaggiBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'predio-pokercat')}><PokerCatBuilding /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'patinhos')}><Blockout draw={drawDucks} /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'recepcao')}><Reception /></InteractiveObject>
      <group position={[4.7, 0.16, -5.65]}><ConciergeNpc /></group>
      <InteractiveObject def={objectDef('city', 'mapa-diagnostico')}><DiagnosticBoard /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'placa-enderecos')}><Blockout draw={drawSignpost} /></InteractiveObject>
      <InteractiveObject def={objectDef('city', 'gato-praca')}><Cat coat={coats.charcoal} sleep /></InteractiveObject>

      {(['ugc', 'kukki'] as const).map((key) => (
        <InteractiveObject key={key} def={objectDef('city', `obra-${key}`)}>
          <Blockout draw={drawLot} seed={{ ugc: 8, kukki: 5 }[key]} />
          {key === 'kukki' && <Blockout draw={drawStationery} />}
          <CanvasPlane draw={lotSigns[key]} size={[2.3, 0.86]} position={[0, 1.45, 2.225]} />
        </InteractiveObject>
      ))}

      {strangers.slice(0, quality === 'low' ? 2 : strangers.length).map(({ route, look }) => <WalkingNpc key={route.id} route={route} look={look} />)}
      <WalkingNpc route={routes.plazaVisitor} look={visitorLook} />
      <WalkingCat route={routes.plazaCat} coat={coats.orange} />
    </>
  );
}

const lotSign = (key: 'ugc' | 'kukki'): Draw2D => (ctx, w, h, fonts) => {
  const { name, tag } = byKey(key);
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.46}px ${fonts.display}`;
  ctx.fillText(name, w / 2, h * 0.36);
  ctx.font = `600 ${h * 0.2}px ${fonts.body}`;
  // O UGC já atende: só o prédio em 3D ainda está em obra.
  ctx.fillText(key === 'ugc' ? 'Prédio em construção' : tag, w / 2, h * 0.76);
};
const lotSigns = { ugc: lotSign('ugc'), kukki: lotSign('kukki') };

const drawCoffeeSign: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#4A3517'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${h * 0.72}px ${fonts.display}`;
  ctx.fillText('Café do rio', w / 2, h / 2);
};

/** Barquinho que vai e volta pelo rio, sem passar sob a ponte. */
function Boat() {
  const boat = useRef<Group>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  useFrame(({ clock }) => {
    if (!boat.current) return;
    const t = reduced ? 0 : clock.elapsedTime * 0.12;
    boat.current.position.set(RIVER_X + Math.sin(t * 3) * 0.3, Math.sin(t * 14) * 0.02, 24.4 + Math.sin(t) * 5.6);
    boat.current.rotation.set(0, Math.cos(t) >= 0 ? 0 : Math.PI, Math.sin(t * 11) * 0.03);
  });
  return <group ref={boat}><Blockout draw={drawBoat} /></group>;
}

/** Gotas em arco saindo do topo da fonte. */
function FountainWater() {
  const drops = useRef<InstancedMesh>(null);
  const surface = useRef<Mesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const dummy = useMemo(() => new Object3D(), []);
  const count = 48;
  useFrame(({ clock }) => {
    if (!drops.current) return;
    const t = reduced ? 0.4 : clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const phase = (t * 0.75 + i / count * 6) % 1;
      const angle = (i % 8) * (Math.PI / 4);
      const radius = 0.12 + phase * 1.02;
      dummy.position.set(Math.cos(angle) * radius, 1.95 + phase * 1.15 - phase * phase * 2.65, Math.sin(angle) * radius);
      dummy.scale.setScalar(0.75 + Math.sin(phase * Math.PI) * 0.5);
      dummy.updateMatrix();
      drops.current.setMatrixAt(i, dummy.matrix);
    }
    drops.current.instanceMatrix.needsUpdate = true;
    if (surface.current) surface.current.position.y = 0.46 + Math.sin(t * 2) * 0.008;
  });
  return (
    <>
      <instancedMesh ref={drops} args={[undefined, undefined, count]} frustumCulled={false}>
        <icosahedronGeometry args={[0.055, 1]} />
        <meshStandardMaterial color="#D9F2F5" roughness={0.15} />
      </instancedMesh>
      <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.46, 0]} receiveShadow>
        <circleGeometry args={[1.5, 40]} />
        <meshStandardMaterial color="#7FBCC4" roughness={0.12} />
      </mesh>
    </>
  );
}

function Petals() {
  const mesh = useRef<InstancedMesh>(null);
  const reduced = useUniverse((s) => s.reducedMotion);
  const dummy = useMemo(() => new Object3D(), []);
  const petals = useMemo(() => {
    const random = seeded(77);
    return Array.from({ length: 90 }, () => ({ x: -13 + random() * 41, z: -13 + random() * 41, speed: 0.25 + random() * 0.3, phase: random() * 10 }));
  }, []);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = reduced ? 3 : clock.elapsedTime;
    petals.forEach(({ x, z, speed, phase }, i) => {
      const fall = (t * speed + phase) % 6;
      dummy.position.set(x + fall * 0.5 + Math.sin(t + phase) * 0.3, 6 - fall, z + fall * 0.4);
      dummy.rotation.set(t * speed * 3, phase, t * speed * 2);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, petals.length]} frustumCulled={false}>
      <boxGeometry args={[0.13, 0.015, 0.09]} />
      <meshStandardMaterial color="#F6B9C4" roughness={0.9} />
    </instancedMesh>
  );
}
