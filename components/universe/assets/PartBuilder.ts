import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Vec3 } from '@/lib/universe/types';

/**
 * BLOCKOUT: arte provisória. Monta modelos por código e mescla tudo em uma
 * geometria por material, então cada modelo custa no máximo quatro draw calls.
 */
export type MaterialKind = 'matte' | 'satin' | 'glass' | 'glow';
export type ModelGeometry = Partial<Record<MaterialKind, THREE.BufferGeometry>>;

interface PartOptions {
  /** Centro em x/z e BASE em y. */
  at: Vec3;
  color: string;
  rot?: Vec3;
  scale?: Vec3;
  mat?: MaterialKind;
  /** Variação aleatória de luminosidade (0 a 1), para tábuas, tijolos e folhas. */
  vary?: number;
}

/** Aleatório determinístico: a cidade é idêntica em toda visita. */
export function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Vértices de uma forma básica, sem transformação e sem índice. */
interface Shape { position: Float32Array; normal: Float32Array }
interface Part extends Shape { color: THREE.Color }

/** Tábuas, folhas e tijolos repetem medidas: cada forma é calculada uma vez só. */
const shapes = new Map<string, Shape>();
function shape(key: string, create: () => THREE.BufferGeometry): Shape {
  let found = shapes.get(key);
  if (!found) {
    const source = create();
    const flat = source.index ? source.toNonIndexed() : source;
    found = { position: flat.getAttribute('position').array as Float32Array, normal: flat.getAttribute('normal').array as Float32Array };
    shapes.set(key, found);
  }
  return found;
}

const empty = (): Record<MaterialKind, Part[]> => ({ matte: [], satin: [], glass: [], glow: [] });

export class PartBuilder {
  private parts = empty();
  private stack: THREE.Matrix4[] = [new THREE.Matrix4()];
  readonly random: () => number;

  constructor(seed = 7) { this.random = seeded(seed); }

  /** Agrupa peças sob uma transformação comum. */
  group(at: Vec3, rotY: number, draw: () => void, scale = 1) {
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(...at),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rotY, 0)),
      new THREE.Vector3(scale, scale, scale)
    );
    this.stack.push(this.stack[this.stack.length - 1].clone().multiply(local));
    draw();
    this.stack.pop();
    return this;
  }

  box([w, h, d]: Vec3, options: PartOptions & { r?: number }) {
    const r = Math.min(options.r ?? 0, w / 2.01, h / 2.01, d / 2.01);
    return this.add(shape(`box ${w} ${h} ${d} ${r}`, () => (r > 0 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d))), h / 2, options);
  }

  cyl(top: number, bottom: number, h: number, options: PartOptions & { seg?: number }) {
    const seg = options.seg ?? 20;
    return this.add(shape(`cyl ${top} ${bottom} ${h} ${seg}`, () => new THREE.CylinderGeometry(top, bottom, h, seg)), h / 2, options);
  }

  ball(r: number, options: PartOptions & { seg?: number }) {
    const seg = options.seg ?? 14;
    return this.add(shape(`ball ${r} ${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7))), r * (options.scale?.[1] ?? 1), options);
  }

  torus(r: number, tube: number, options: PartOptions & { arc?: number }) {
    const arc = options.arc ?? Math.PI * 2;
    return this.add(shape(`torus ${r} ${tube} ${arc}`, () => new THREE.TorusGeometry(r, tube, 8, 28, arc)), 0, options);
  }

  /** Copa ou arbusto: esferas facetadas agrupadas. */
  foliage(r: number, options: PartOptions & { blobs?: number }) {
    const blobs = options.blobs ?? 6;
    const [x, y, z] = options.at;
    for (let i = 0; i < blobs; i++) {
      const angle = (i / blobs) * Math.PI * 2 + this.random();
      const spread = i === 0 ? 0 : r * 0.55;
      const size = r * (i === 0 ? 0.85 : 0.5 + this.random() * 0.22);
      const lift = i === 0 ? r * 0.2 : this.random() * r * 0.75;
      this.add(scaled(shape('ico', () => new THREE.IcosahedronGeometry(1, 1)), size), size, {
        ...options, at: [x + Math.cos(angle) * spread, y + lift, z + Math.sin(angle) * spread], vary: options.vary ?? 0.14
      });
    }
    return this;
  }

  build(): ModelGeometry {
    const result: ModelGeometry = {};
    for (const kind of Object.keys(this.parts) as MaterialKind[]) {
      const list = this.parts[kind];
      if (!list.length) continue;
      const size = list.reduce((sum, part) => sum + part.position.length, 0);
      const position = new Float32Array(size);
      const normal = new Float32Array(size);
      const color = new Float32Array(size);
      let offset = 0;
      for (const part of list) {
        position.set(part.position, offset);
        normal.set(part.normal, offset);
        for (let i = 0; i < part.position.length; i += 3) part.color.toArray(color, offset + i);
        offset += part.position.length;
      }
      const merged = new THREE.BufferGeometry();
      merged.setAttribute('position', new THREE.BufferAttribute(position, 3));
      merged.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
      merged.setAttribute('color', new THREE.BufferAttribute(color, 3));
      result[kind] = merged;
    }
    this.parts = empty();
    return result;
  }

  private add(source: Shape, lift: number, { at, color, rot, scale, mat = 'matte', vary = 0 }: PartOptions) {
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(at[0], at[1] + lift, at[2]),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot ?? [0, 0, 0]))),
      new THREE.Vector3(...(scale ?? [1, 1, 1]))
    ).premultiply(this.stack[this.stack.length - 1]);
    const tint = new THREE.Color(color);
    if (vary) tint.offsetHSL(0, 0, (this.random() - 0.5) * vary);
    const position = new THREE.BufferAttribute(source.position.slice(), 3).applyMatrix4(matrix);
    const normal = new THREE.BufferAttribute(source.normal.slice(), 3).applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(matrix));
    this.parts[mat].push({ position: position.array as Float32Array, normal: normal.array as Float32Array, color: tint });
    return this;
  }
}

/** Folhagem tem tamanho sorteado: amplia a mesma forma em vez de criar outra. */
const scaled = ({ position, normal }: Shape, size: number): Shape => ({ position: position.map((value) => value * size), normal });
