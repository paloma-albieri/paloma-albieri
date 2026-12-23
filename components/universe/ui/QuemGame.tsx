'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Lock, Trophy, X } from 'lucide-react';
import { quemEditorial } from '@/lib/universe/quemEditorial';
import styles from './quem.module.css';

/** Textos e missões de uma página com jogo. */
export interface PageGame {
  label: string; open: string; close: string; unlocked: string; locked: string;
  achievements: { id: string; title: string; clue: string }[];
  final: { title: string; text: string };
}

type Game = { game: PageGame; unlocked: Set<string>; unlock: (id: string) => void; gems: Set<string>; takeGem: (tone: string) => void };
const GameContext = createContext<Game>({ game: quemEditorial.game, unlocked: new Set(), unlock: () => undefined, gems: new Set(), takeGem: () => undefined });
export const useQuemGame = () => useContext(GameContext);

/**
 * Jogo das páginas editoriais ("Quem é a Paloma?" por padrão; outras passam o seu `game`): cada seção tem uma missão, e cada missão cumprida
 * desbloqueia uma conquista, avisada num toast e somada ao placar flutuante.
 */
export function QuemGame({ game = quemEditorial.game, children }: { game?: PageGame; children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<Set<string>>(() => new Set());
  const [toast, setToast] = useState<{ id: string; key: number } | null>(null);
  const unlock = useCallback((id: string) => {
    setUnlocked((current) => {
      if (current.has(id)) return current;
      setToast({ id, key: Date.now() });
      return new Set(current).add(id);
    });
  }, []);
  const [gems, setGems] = useState<Set<string>>(() => new Set());
  const takeGem = useCallback((tone: string) => setGems((current) => (current.has(tone) ? current : new Set(current).add(tone))), []);
  useEffect(() => { if (gems.size >= 3) unlock('joias'); }, [gems, unlock]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const shown = toast && game.achievements.find((a) => a.id === toast.id);
  return (
    <GameContext.Provider value={{ game, unlocked, unlock, gems, takeGem }}>
      {children}
      <Tracker />
      <div className={styles.toastArea} aria-live="polite">
        {shown && (
          <div key={toast.key} className={styles.toast}>
            <span className={styles.trophy} aria-hidden="true"><Trophy size={22} strokeWidth={1.5} /></span>
            <p><span>{game.unlocked}</span><strong>{shown.title}</strong></p>
            <span className={styles.toastCount} aria-hidden="true">{unlocked.size}/{game.achievements.length}</span>
          </div>
        )}
      </div>
    </GameContext.Provider>
  );
}

/** Placar flutuante: aparece enquanto a página escrita está na tela; abre a lista de conquistas e dicas. */
function Tracker() {
  const { game, unlocked } = useQuemGame();
  const TOTAL = game.achievements.length;
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Aparece depois da abertura (lá a ficha já mostra as conquistas) e some quando a página sai da tela.
    const page = anchor.current?.closest('[data-place]');
    const hero = page?.querySelector('header');
    if (!page || !hero || !('IntersectionObserver' in window)) { setVisible(true); return; }
    // Numa rolagem rápida chegam vários avisos juntos: vale o último.
    const latest = (entries: IntersectionObserverEntry[]) => entries[entries.length - 1].isIntersecting;
    let inPage = false;
    let inHero = true;
    let inForm = false;
    const sync = () => setVisible(inPage && !inHero && !inForm);
    const pageObserver = new IntersectionObserver((entries) => { inPage = latest(entries); sync(); }, { rootMargin: '-30% 0px -30% 0px' });
    // Um formulário marcado com data-hide-tracker fica livre: o placar sai de cima dos campos.
    const form = page.querySelector('[data-hide-tracker]');
    const formObserver = new IntersectionObserver((entries) => { inForm = latest(entries); sync(); });
    if (form) formObserver.observe(form);
    const heroObserver = new IntersectionObserver((entries) => { inHero = latest(entries); sync(); }, { rootMargin: '0px 0px -40% 0px' });
    pageObserver.observe(page);
    heroObserver.observe(hero);
    return () => { pageObserver.disconnect(); heroObserver.disconnect(); formObserver.disconnect(); };
  }, []);

  return (
    <>
      <span ref={anchor} hidden />
      <div className={styles.tracker} data-visible={visible || open || undefined}>
        {open && (
          <div className={styles.trackerPanel} id="quem-conquistas">
            <p className={styles.trackerTitle}>{game.label} <strong>{unlocked.size}/{TOTAL}</strong></p>
            <ol>
              {game.achievements.map(({ id, title, clue }) => {
                const done = unlocked.has(id);
                return (
                  <li key={id} data-done={done || undefined}>
                    <span className={styles.trackerIcon} aria-hidden="true">{done ? <Trophy size={16} /> : <Lock size={14} />}</span>
                    <span><strong>{title}</strong>{done ? null : <><span className={styles.srOnly}>{game.locked}. </span>{clue}</>}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
        <button type="button" className={styles.trackerButton} aria-expanded={open} aria-controls="quem-conquistas" onClick={() => setOpen(!open)}
          aria-label={`${open ? game.close : game.open}: ${unlocked.size} de ${TOTAL}`}>
          {open ? <X size={18} aria-hidden="true" /> : <Trophy size={18} aria-hidden="true" />}
          <span aria-hidden="true">{unlocked.size}/{TOTAL}</span>
          <span className={styles.trackerPips} aria-hidden="true">
            {game.achievements.map(({ id }) => <span key={id} data-on={unlocked.has(id) || undefined} />)}
          </span>
        </button>
      </div>
    </>
  );
}

/** Desbloqueia uma conquista quando a leitura chega a este ponto (fim da trajetória), mesmo num salto. */
export function ReachAchievement({ id }: { id: string }) {
  const { unlock } = useQuemGame();
  const spot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = spot.current;
    if (!element) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      if (element.getBoundingClientRect().top > window.innerHeight * 0.9) return;
      unlock(id);
      window.removeEventListener('scroll', onScroll);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [id, unlock]);
  return <span ref={spot} className={styles.reach} aria-hidden="true" />;
}

/** Recompensa final na chamada de contato, quando todas as conquistas foram desbloqueadas. */
export function FinalReward() {
  const { game, unlocked } = useQuemGame();
  if (unlocked.size < game.achievements.length) return null;
  return (
    <div className={`${styles.reward} ${styles.finalReward}`} role="status">
      <span className={styles.trophy} aria-hidden="true"><Trophy size={26} strokeWidth={1.5} /></span>
      <p><strong>{game.final.title}</strong>{game.final.text}</p>
    </div>
  );
}
