'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSelectedLayoutSegment } from 'next/navigation';
import { ArrowLeft, Minus, Plus, RotateCcw } from 'lucide-react';
import { pages } from '@/lib/universe/content';
import { byKey, bySlug, hrefFor, UNIVERSE_PATH } from '@/lib/universe/establishments';
import { gameScene } from '@/lib/universe/gameScenes';
import { homeCopy } from '@/lib/universe/homeCopy';
import { homeZone } from '@/lib/universe/homeZones';
import { sceneObjects } from '@/lib/universe/objects';
import { socialRoom } from '@/lib/universe/socialCopy';
import type { SceneId } from '@/lib/universe/types';
import { roomLoaders } from './rooms/loaders';
import { useUniverse } from './state/store';
import { Dialogs } from './ui/Dialogs';
import { HomeControls } from './ui/HomeControls';
import styles from './ui/universe.module.css';

const loadCanvas = () => import('./UniverseCanvas');
const UniverseCanvas = dynamic(loadCanvas, { ssr: false });

const ENTER_MS = 1250;
const VEIL_MS = 320;
const EGG_MS = 3400;

/**
 * Fica no layout de /pt/universo: o canvas sobrevive à troca de rota, então a
 * URL é a fonte da verdade da cena e o botão voltar funciona sozinho.
 */
export function UniverseStage() {
  const segment = useSelectedLayoutSegment();
  const scene: SceneId | null = segment === null ? 'city' : bySlug(segment)?.scene ?? null;

  // O cabeçalho fixo do site muda de altura quando o texto quebra em telas estreitas.
  useEffect(() => {
    const header = document.querySelector('header');
    const root = document.querySelector('main');
    if (!header || !root) return;
    const observer = new ResizeObserver(() => root.style.setProperty('--header', `${header.offsetHeight}px`));
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {scene && <Stage scene={scene} />}
      <Dialogs scene={scene} />
    </>
  );
}

function Stage({ scene }: { scene: SceneId }) {
  const router = useRouter();
  const host = useRef<HTMLElement>(null);
  const lastScene = useRef(scene);
  const listToggle = useRef<HTMLButtonElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [debug, setDebug] = useState(false);
  const [shown, setShown] = useState<SceneId>(scene);
  const [listOpen, setListOpen] = useState(false);
  const { readyScene, entering, egg, failed, quality, reducedMotion, zone, home } = useUniverse();
  const { setQuality, setReducedMotion, setFailed, setHovered, clearEgg, cancelEntering, camera, interact, openPanel } = useUniverse.getState();
  const ready = readyScene === scene && shown === scene;
  const broken = supported === false || failed;

  useEffect(() => {
    // Criar um contexto só para testar custa meio segundo; se o real falhar, StageBoundary mostra o texto.
    setSupported('WebGL2RenderingContext' in window);
    setDebug(new URLSearchParams(window.location.search).get('debug') === '1');
    setFailed(false);
    const modest = window.matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    setQuality(modest ? 'medium' : 'high');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, [setFailed, setQuality, setReducedMotion]);

  // Baixa o motor e a cena ao mesmo tempo, em vez de um depois do outro.
  useEffect(() => {
    void loadCanvas().catch(() => undefined);
    void roomLoaders[scene]().catch(() => undefined);
  }, [scene]);

  // Pausa o desenho quando a cena sai da tela ou a aba fica escondida.
  useEffect(() => {
    if (!host.current) return;
    let intersecting = true;
    const update = () => setOnScreen(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; update(); });
    observer.observe(host.current);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  // A rota mudou: cobre com o véu, troca a cena e só então descobre.
  useEffect(() => {
    // Voltar pelo navegador pode manter a página rolada, e fora da tela o 3D fica pausado.
    if (lastScene.current !== scene) window.scrollTo({ top: 0, behavior: 'instant' });
    lastScene.current = scene;
    cancelEntering();
    setListOpen(false);
    const timer = window.setTimeout(() => setShown(scene), reducedMotion ? 0 : VEIL_MS);
    return () => window.clearTimeout(timer);
  }, [scene, reducedMotion, cancelEntering]);

  useEffect(() => {
    if (!entering) return;
    const room = byKey(entering).scene;
    if (room) void roomLoaders[room]();
    router.prefetch(hrefFor(entering));
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      router.push(`${hrefFor(entering)}${window.location.search}`, { scroll: false });
    }, reducedMotion ? 0 : ENTER_MS);
    return () => window.clearTimeout(timer);
  }, [entering, reducedMotion, router]);

  useEffect(() => {
    if (!egg) return;
    // Nas salas com jogo o balão é escrito letra a letra; com "Saiba mais", fica mais tempo para dar tempo de clicar.
    const timer = window.setTimeout(() => clearEgg(egg.nonce), EGG_MS + (gameScene(scene) ? egg.text.length * 14 : 0) + (egg.next ? 6000 : 0));
    return () => window.clearTimeout(timer);
  }, [egg, clearEgg, scene]);

  const city = scene === 'city';
  const hint = { city: 'Comece pela casa da Paloma ou peça ajuda na recepção!', quem: homeCopy.hint, social: socialRoom.hint, sites: 'psst… clica nos objetos da salinha', inzaggi: 'psst… clica nos produtinhos da salinha', pokercat: 'O gato está no ar. Clique no estúdio!', ugc: 'Cada canto é uma área. Clique na sua!', kukki: 'A loja abre em breve. Pode mexer em tudo!' }[scene];
  const objects = sceneObjects[scene];
  const spot = scene === 'quem' ? homeZone(zone) : null;

  return (
    <section ref={host} className={styles.stage} data-scene={scene} data-tone={gameScene(scene) ? scene : undefined} data-ready={ready} data-quality={quality} data-night={scene === 'quem' && home.night}
      aria-label={scene === 'city' ? 'Praça do Universo Paloma em 3D' : `${pages[scene].roomSign} em 3D`}>
      <div className={styles.viewport}>
        {supported && !failed && (
          <StageBoundary onError={() => setFailed(true)}>
            <UniverseCanvas scene={shown} active={onScreen} debug={debug} />
          </StageBoundary>
        )}

        {broken ? (
          <div className={styles.fallback} role="status">
            <p>Seu navegador não conseguiu abrir a versão 3D.</p>
            <p>Todo o conteúdo está logo abaixo, em texto.</p>
            {failed && supported && <button type="button" className={styles.buttonGhost} onClick={() => setFailed(false)}>Tentar de novo</button>}
          </div>
        ) : (
          <>
            <div className={styles.veil} data-open={ready} role="status">{ready ? '' : city ? 'Montando a praça…' : 'Abrindo a salinha…'}</div>

            <div className={styles.topLeft}>
              {!city && (
                <Link href={`${UNIVERSE_PATH}${debug ? '?debug=1' : ''}`} scroll={false} className={styles.chip}>
                  <ArrowLeft size={18} aria-hidden="true" /> Voltar à praça
                </Link>
              )}
              {spot
                ? <p className={styles.zoneTitle} aria-live="polite"><strong>{spot.name}</strong>{spot.text}</p>
                : <p className={styles.hint}>{hint}</p>}
            </div>

            <div className={styles.cameraButtons} role="group" aria-label="Câmera">
              <button type="button" onClick={() => camera('in')} aria-label="Aproximar"><Plus size={20} aria-hidden="true" /></button>
              <button type="button" onClick={() => camera('out')} aria-label="Afastar"><Minus size={20} aria-hidden="true" /></button>
              <button type="button" onClick={() => camera('reset')} aria-label="Redefinir câmera"><RotateCcw size={18} aria-hidden="true" /></button>
            </div>

            {scene === 'quem' && ready && <HomeControls />}

            <div className={styles.objects}>
              {listOpen && (
                <ul id="lista-objetos">
                  {objects.map((object) => (
                    <li key={object.id}>
                      <button type="button" onClick={() => {
                          // O item some junto com a lista: devolve o foco ao botão para o diálogo restaurá-lo ao fechar.
                          listToggle.current?.focus();
                          setListOpen(false);
                          interact(object, true);
                        }}
                        onFocus={() => setHovered(object.id)} onBlur={() => setHovered(null)}
                        onMouseEnter={() => setHovered(object.id)} onMouseLeave={() => setHovered(null)}>
                        <strong>{object.name}</strong><span>{object.hint}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <button ref={listToggle} type="button" className={styles.chip} aria-expanded={listOpen} aria-controls="lista-objetos" onClick={() => setListOpen(!listOpen)}>
                O que tem aqui
              </button>
            </div>
            <p className={styles.srOnly} aria-live="polite">{entering ? `Entrando em ${byKey(entering).name}` : egg?.text}</p>
            {debug && <DebugReadout />}
          </>
        )}
      </div>
      <nav className={styles.modeBar} aria-label="Modos de navegação">
        <a href="#conteudo-principal">Ler em texto</a>
        <Link href="/pt">Site convencional</Link>
        <button type="button" onClick={() => openPanel('concierge')}>Recepção</button>
      </nav>
    </section>
  );
}

function DebugReadout() {
  const [text, setText] = useState('');
  const quality = useUniverse((s) => s.quality);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const stats = window.__universe?.stats();
      if (stats) setText(`${stats.fps} fps · ${stats.calls} draws · ${Math.round(stats.triangles / 1000)}k tri · ${stats.geometries} geo · ${stats.textures} tex`);
    }, 500);
    return () => window.clearInterval(timer);
  }, []);
  return <output className={styles.debug}>{text} · {quality}</output>;
}

class StageBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error('[universo] falha ao renderizar o 3D', error); this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}
