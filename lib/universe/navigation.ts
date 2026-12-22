import type { Obstacle, Point2, SceneId } from './types';

/**
 * Navegação por waypoints (Fase 2). A Fase 5 troca a origem dos pontos por
 * pathfinding sobre superfícies caminháveis; o Walker continua o mesmo.
 */
export interface Route { id: string; points: Point2[]; speed: number; /** segundos parado em cada ponto */ pause: number }

export const obstacles: Record<SceneId, Obstacle[]> = {
  city: [
    { id: 'predio-sites', x: 20.5, z: -9.4, w: 8.8, d: 7.2 },
    { id: 'predio-social', x: 19.5, z: 0, w: 6.4, d: 5.6 },
    { id: 'predio-ugc', x: 19.6, z: 6.4, w: 6.2, d: 5.3 },
    { id: 'predio-inzaggi', x: -8.4, z: 20.3, w: 7, d: 5.8 },
    { id: 'degraus', x: 20.5, z: -5.4, w: 2.8, d: 1 },
    { id: 'fonte', x: 3.2, z: 3.2, w: 3.8, d: 3.8 },
    { id: 'placa', x: 6.9, z: 8.7, w: 0.8, d: 0.8 },
    { id: 'banco-oeste', x: 0.1, z: 6.1, w: 2.1, d: 1 },
    { id: 'recepcao', x: 4.7, z: -5.3, w: 3.9, d: 2.8 },
    { id: 'painel-diagnostico', x: 1.5, z: -4.2, w: 1.7, d: 0.6 },
    { id: 'banco-leste', x: 8.2, z: 4.4, w: 0.8, d: 2.1 },
    { id: 'cafe', x: 24, z: 28.2, w: 5.4, d: 4.6 },
    { id: 'rio', x: 30.2, z: -3.2, w: 3.8, d: 23.8 },
    { id: 'rio-sul', x: 30.2, z: 24.8, w: 3.8, d: 17.4 },
    { id: 'coreto', x: 4.4, z: 28.6, w: 4.2, d: 4.2 },
    { id: 'parquinho', x: -9.6, z: 29, w: 7.4, d: 4 },
    { id: 'laguinho', x: -7.6, z: 5, w: 5.4, d: 4 },
    { id: 'predio-kukki', x: 4, z: 20.4, w: 6.2, d: 5.3 },
    { id: 'predio-pokercat', x: 20.2, z: 19.8, w: 6.5, d: 5.6 },
    { id: 'predio-quem', x: -4.8, z: -4.9, w: 10, d: 7.9 }
  ],
  quem: [
    { id: 'geladeira', x: -6.3, z: -5, w: 1.2, d: 1.1 },
    { id: 'bancada', x: -3.6, z: -5.12, w: 3.8, d: 1 },
    { id: 'mesa-trabalho', x: 2.3, z: -4.7, w: 2.3, d: 1.9 },
    { id: 'espelho', x: 4.15, z: -5.3, w: 0.9, d: 0.4 },
    { id: 'estante-livros', x: 5.85, z: -5.3, w: 1.9, d: 0.6 },
    { id: 'toca-discos', x: -6.75, z: -2.6, w: 0.7, d: 1.5 },
    { id: 'abajur', x: -6.6, z: 2.75, w: 0.6, d: 0.6 },
    { id: 'pole', x: 4.7, z: 1.6, w: 2.4, d: 2.4 },
    { id: 'mesa-cafe', x: -2.35, z: 1.3, w: 2.3, d: 2.4 },
    { id: 'sofa', x: -6.4, z: 0.6, w: 1.2, d: 3.2 },
    { id: 'cama', x: -5.75, z: 4.4, w: 2.6, d: 2.2 },
    { id: 'torre-casa', x: 6.3, z: -2.2, w: 1.7, d: 1.3 },
    { id: 'paloma-casa', x: 0.2, z: -1.7, w: 0.7, d: 0.7 },
    { id: 'gato-casa', x: 1.2, z: 4.6, w: 0.6, d: 1 },
    { id: 'quebra-cabeca', x: 0.95, z: 1.3, w: 1.8, d: 1.4 },
    { id: 'ferramentas', x: 6.6, z: 3.1, w: 1.4, d: 1.4 },
    { id: 'telescopio', x: -3, z: 4.7, w: 1.1, d: 1 },
    { id: 'atelie', x: 3.6, z: 4.7, w: 2, d: 1.4 },
    { id: 'globo', x: 6.6, z: -0.2, w: 1.1, d: 1.1 },
    { id: 'album-historia', x: -2.6, z: -2.5, w: 1.5, d: 1 },
    { id: 'mala', x: 3.4, z: -2.1, w: 1, d: 0.8 },
    { id: 'gato-oruin', x: 5.5, z: 5, w: 1.3, d: 1.3 }
  ],
  social: [
    { id: 'cesto-posts', x: -4.3, z: 3.4, w: 1.7, d: 1.8 },
    { id: 'espelho-perfil', x: -3.9, z: -4.1, w: 1.4, d: 0.6 },
    { id: 'bussola', x: -3.6, z: -1.2, w: 1.3, d: 1.3 },
    { id: 'claquete', x: 3.6, z: 0.4, w: 2.3, d: 1.5 },
    { id: 'grafico', x: 3.4, z: -4.2, w: 2.4, d: 0.8 },
    { id: 'ring-light', x: 5.5, z: -1.7, w: 0.8, d: 0.8 },
    { id: 'mesa-social', x: -0.9, z: 1.1, w: 2.8, d: 2.5 },
    { id: 'paloma-social', x: 0.6, z: -2.3, w: 0.5, d: 0.5 },
    { id: 'gato-social', x: 1.7, z: 3.5, w: 0.6, d: 1 }
  ],
  pokercat: [
    { id: 'tela-canal', x: -2.7, z: -4.35, w: 3.3, d: 0.8 },
    { id: 'stickers', x: 4.6, z: -4.35, w: 2.1, d: 0.8 },
    { id: 'guia-basico', x: 4.8, z: -1.7, w: 1.2, d: 1.2 },
    { id: 'podcast', x: -2.1, z: 1.5, w: 3.2, d: 1.8 },
    { id: 'pokercat', x: -2.9, z: -0.6, w: 1.6, d: 1.4 },
    { id: 'mesa-poker', x: 2.8, z: 2.3, w: 3.7, d: 2.6 },
    { id: 'reviews', x: -5.85, z: -1.8, w: 0.7, d: 2 },
    { id: 'fichas', x: -4.7, z: 3.8, w: 1.8, d: 1.5 },
    { id: 'camera', x: 0.35, z: 3.6, w: 0.7, d: 0.7 }
  ],
  ugc: [
    { id: 'penteadeira', x: -3.9, z: -4, w: 2.4, d: 1.5 },
    { id: 'skincare', x: 4, z: -4.3, w: 2.4, d: 1 },
    { id: 'arara', x: -5.4, z: -1.3, w: 0.8, d: 2.3 },
    { id: 'bancada-tech', x: -5.4, z: 2.1, w: 1, d: 2.4 },
    { id: 'caixa-produto', x: 2.4, z: 0.6, w: 2, d: 2 },
    { id: 'passo-a-passo', x: 5.4, z: -1.4, w: 1.6, d: 0.8 },
    { id: 'camera-ugc', x: 3.9, z: 3.3, w: 0.8, d: 0.8 },
    { id: 'mesa-ugc', x: -2, z: 1.8, w: 2.8, d: 2.5 },
    { id: 'ring-light', x: -1.9, z: -3.5, w: 0.8, d: 0.6 },
    { id: 'paloma-ugc', x: -0.3, z: -1.6, w: 0.5, d: 0.5 },
    { id: 'gato-ugc', x: 1, z: 4, w: 0.6, d: 1 }
  ],
  kukki: [
    { id: 'album', x: -1.9, z: 2, w: 2, d: 1.3 },
    { id: 'journaling', x: 2.5, z: 1.8, w: 2, d: 1.7 },
    { id: 'pote-canetas', x: -5.1, z: -1.7, w: 1.3, d: 1.3 },
    { id: 'sensorial', x: -4.7, z: 2.6, w: 2.1, d: 2.1 },
    { id: 'fitas', x: 0.4, z: -4.4, w: 2.2, d: 0.8 },
    { id: 'mesa-kawaii', x: 5.3, z: 0.3, w: 1.7, d: 0.9 },
    { id: 'balcao-kukki', x: 3.9, z: -2.8, w: 2.8, d: 1 },
    { id: 'mascote-kukki', x: -1.4, z: -1.8, w: 1.2, d: 1 },
    { id: 'paloma-kukki', x: 3.9, z: -3.75, w: 0.6, d: 0.5 }
  ],
  sites: [
    { id: 'mesa-dev', x: -2.9, z: -3.45, w: 3.4, d: 1.3 },
    { id: 'cadeira-dev', x: -3.3, z: -2.2, w: 0.9, d: 0.9 },
    { id: 'servidor', x: 4.65, z: -3.65, w: 1.2, d: 1.1 },
    { id: 'reuniao', x: 2.7, z: 1.7, w: 3, d: 3 },
    { id: 'robo', x: -2.5, z: 1.9, w: 1, d: 1 },
    { id: 'paloma', x: 0.1, z: -1.9, w: 0.7, d: 0.7 },
    { id: 'pufe', x: -4.4, z: 3.5, w: 1.3, d: 1.3 }
  ],
  inzaggi: [
    { id: 'torre-gatos', x: -4.1, z: -3.2, w: 1.7, d: 1.3 },
    { id: 'mochila-gatos', x: -1.5, z: -3.4, w: 1.35, d: 1.1 },
    { id: 'comedouro-gatos', x: 0.95, z: -3.4, w: 1.7, d: 1.1 },
    { id: 'balcao-loja', x: 3.7, z: -2.7, w: 2.5, d: 0.95 },
    { id: 'paloma-loja', x: 3.4, z: -3.65, w: 0.7, d: 0.6 },
    { id: 'cama-patinha', x: 2.9, z: 2.2, w: 2, d: 2 },
    { id: 'brinquedo-gatos', x: -0.4, z: 2.3, w: 1.1, d: 1 },
    { id: 'gato-loja', x: 0.9, z: 1.4, w: 0.6, d: 1 },
    { id: 'saco-dormir', x: -3.9, z: 1.9, w: 1.9, d: 1.9 },
    { id: 'estante', x: -5.1, z: 4, w: 0.7, d: 1.3 }
  ]
};

export const routes = {
  plazaVisitor: { id: 'plazaVisitor', points: [[0.2, 0.4], [6, 0.4], [6.3, 6.4], [2.2, 7], [-2, 7], [-2, 4.4]], speed: 1.15, pause: 1.6 },
  plazaCat: { id: 'plazaCat', points: [[-8.6, 1.1], [-1.6, 1.1], [-2.4, 7.4], [-1.9, 1.1]], speed: 0.85, pause: 2.4 },
  eastSidewalk: { id: 'eastSidewalk', points: [[9.6, 8.8], [9.6, -12.8]], speed: 1.1, pause: 1.4 },
  shopSidewalk: { id: 'shopSidewalk', points: [[15.2, -12.4], [15.2, -4.2], [18.6, -4.1], [15.2, -4.2], [15.2, 9]], speed: 1, pause: 2.2 },
  southSidewalk: { id: 'southSidewalk', points: [[-12.8, 15.2], [9.2, 15.2]], speed: 1.05, pause: 1.6 },
  crosser: { id: 'crosser', points: [[3.5, 9.6], [3.5, 15.2], [8.6, 15.2], [3.5, 15.2], [3.5, 9.6], [-10, 9.6]], speed: 1.2, pause: 1.2 },
  parkWalk: { id: 'parkWalk', points: [[-3.4, 15.4], [-3.4, 23.9], [-7.6, 23.9], [-3.4, 23.9]], speed: 0.9, pause: 2.6 },
  shopCat: { id: 'shopCat', points: [[-2.4, -1], [-2.3, 4.1], [1.4, 4.1], [-1.6, 4.1], [-1.7, 0.6]], speed: 0.8, pause: 2.2 },
  shopVisitor: { id: 'shopVisitor', points: [[-1.4, -2.2], [0.9, -2.2], [3.4, -1.5], [4.6, 0.3], [1.2, 0.3]], speed: 0.95, pause: 2.6 },
  riverWalk: { id: 'riverWalk', points: [[27.5, 16.6], [27.5, 32]], speed: 0.95, pause: 2.2 },
  promenade: { id: 'promenade', points: [[27.6, 7.4], [27.6, -13]], speed: 0.95, pause: 2 },
  pokerGuest: { id: 'pokerGuest', points: [[-0.3, -3.1], [2.8, -3.2], [1.4, -0.4], [2.8, -0.2], [0.4, -1.2]], speed: 0.9, pause: 2.6 },
  ugcGuest: { id: 'ugcGuest', points: [[-3.8, -1.9], [1.2, -2.7], [3.6, -2.2], [0.6, -0.8], [0.4, 2.6], [0.6, -0.8], [-2.6, -0.8]], speed: 0.9, pause: 2.6 },
  kukkiGuest: { id: 'kukkiGuest', points: [[-3.4, -3.3], [1.2, -3.2], [1.6, -0.6], [0.3, -0.3], [0.3, 3.4], [0.3, -0.3], [-3.2, -0.2]], speed: 0.9, pause: 2.6 },
  socialTeam: { id: 'socialTeam', points: [[-1.9, -3], [2.1, -3.3], [2, -0.4], [1.7, 2.3], [2, -0.4], [-0.9, -1.2]], speed: 0.95, pause: 2.4 },
  labTeam: { id: 'labTeam', points: [[1.4, -2.9], [3.4, -2.2], [3.4, -0.8], [0.2, -0.6], [-0.4, 3.6], [-0.9, 0.2], [1.3, -0.6]], speed: 1, pause: 2 }
} satisfies Record<string, Route>;

export const CHARACTER_RADIUS = 0.3;

/** Segmento contra caixa expandida pelo raio (método das faixas). */
export function segmentHits(a: Point2, b: Point2, box: Obstacle, radius = CHARACTER_RADIUS): boolean {
  let near = 0;
  let far = 1;
  const axes = [
    [a[0], b[0] - a[0], box.x, box.w / 2 + radius],
    [a[1], b[1] - a[1], box.z, box.d / 2 + radius]
  ] as const;
  for (const [origin, delta, center, half] of axes) {
    if (Math.abs(delta) < 1e-9) {
      if (Math.abs(origin - center) >= half) return false;
      continue;
    }
    const first = (center - half - origin) / delta;
    const second = (center + half - origin) / delta;
    near = Math.max(near, Math.min(first, second));
    far = Math.min(far, Math.max(first, second));
    if (near >= far) return false;
  }
  return true;
}

/** Lista "segmento x obstáculo" de uma rota fechada. Vazia = rota livre. */
export function routeCollisions(route: Route, scene: SceneId): string[] {
  return route.points.flatMap((point, index) => {
    const next = route.points[(index + 1) % route.points.length];
    return obstacles[scene].filter((box) => segmentHits(point, next, box)).map((box) => `${route.id}#${index} x ${box.id}`);
  });
}

export interface Walker { x: number; z: number; heading: number; target: number; wait: number; moving: boolean }

export function createWalker(route: Route): Walker {
  const [x, z] = route.points[0];
  const next = route.points[1];
  return { x, z, heading: Math.atan2(next[0] - x, next[1] - z), target: 1, wait: route.pause, moving: false };
}

/** Avança o personagem. Muta e devolve o mesmo objeto para não alocar por quadro. */
export function stepWalker(walker: Walker, route: Route, delta: number): Walker {
  const [tx, tz] = route.points[walker.target];
  const dx = tx - walker.x;
  const dz = tz - walker.z;
  const distance = Math.hypot(dx, dz);
  const desired = distance > 1e-6 ? Math.atan2(dx, dz) : walker.heading;
  const turn = Math.atan2(Math.sin(desired - walker.heading), Math.cos(desired - walker.heading));
  walker.heading += turn * (1 - Math.exp(-7 * delta));
  if (walker.wait > 0) {
    walker.wait -= delta;
    walker.moving = false;
    return walker;
  }
  walker.moving = true;
  const travel = route.speed * delta;
  if (travel >= distance) {
    walker.x = tx;
    walker.z = tz;
    walker.target = (walker.target + 1) % route.points.length;
    walker.wait = route.pause;
  } else {
    walker.x += (dx / distance) * travel;
    walker.z += (dz / distance) * travel;
  }
  return walker;
}
