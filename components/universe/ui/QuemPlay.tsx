'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import { Check, Gem, Heart, Lightbulb, Fingerprint, MousePointerClick, Cpu, Route, MessagesSquare, Plus } from 'lucide-react';
import { quemEditorial, type EditorialItem } from '@/lib/universe/quemEditorial';
import { Paragraphs } from './RichText';
import { useQuemGame } from './QuemGame';
import styles from './quem.module.css';

const game = quemEditorial.game;
type Tone = keyof typeof game.gemNames;

// ---------- O que eu faço: uma joia em cada cartão; as três juntas desbloqueiam a conquista ----------
export function GemButton({ tone }: { tone: Tone }) {
  const { gems, takeGem } = useQuemGame();
  const taken = gems.has(tone);
  const take = () => takeGem(tone);
  return (
    <button type="button" className={styles.gem} data-taken={taken || undefined} aria-pressed={taken} aria-label={game.gem(game.gemNames[tone])} title={game.gem(game.gemNames[tone])} onClick={take}>
      <Gem size={22} strokeWidth={1.5} aria-hidden="true" />
      <span className={styles.burst} aria-hidden="true" />
    </button>
  );
}

// ---------- Como penso e trabalho: seis habilidades fechadas; abrir todas desbloqueia a conquista ----------
const skillIcons = [Lightbulb, Fingerprint, MousePointerClick, Cpu, Route, MessagesSquare];

export function QuemSkills({ items }: { items: EditorialItem[] }) {
  const { unlock } = useQuemGame();
  const [opened, setOpened] = useState<boolean[]>(() => items.map(() => false));
  useEffect(() => { if (opened.every(Boolean)) unlock('habilidades'); }, [opened, unlock]);
  const found = opened.filter(Boolean).length;
  return (
    <div className={styles.skills}>
      <p className={styles.skillsBar}>
        <span>{game.skillHint}</span>
        <span className={styles.pips} aria-hidden="true">{opened.map((on, i) => <span key={i} data-on={on || undefined} />)}</span>
        <strong aria-live="polite">{found}/{items.length}</strong>
      </p>
      <ul className={styles.benefits}>
        {items.map((item, i) => {
          const Icon = skillIcons[i % skillIcons.length];
          return (
            <li key={item.title} data-reveal="up" style={{ '--i': i % 2 } as React.CSSProperties}>
              <details className={styles.skill} onToggle={(event) => {
                if (!(event.currentTarget as HTMLDetailsElement).open) return;
                setOpened((list) => list.map((value, k) => value || k === i));
              }}>
                <summary>
                  <span className={styles.skillIcon} aria-hidden="true"><Icon size={20} strokeWidth={1.5} /></span>
                  <h3>{item.title}</h3>
                  <span className={styles.skillState} aria-hidden="true">{opened[i] ? <Check size={18} /> : <Plus size={18} />}</span>
                </summary>
                <div className={styles.skillBody}><Paragraphs text={item.text} /></div>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------- Gatos: carinho em cada um; o Oruin precisa de três tentativas ----------
export function QuemCats({ items }: { items: EditorialItem[] }) {
  const { unlock } = useQuemGame();
  const [pets, setPets] = useState<number[]>(() => items.map(() => 0));
  const names = items.map((item) => item.title.split(',')[0]);
  const needed = names.map((name) => game.reactions[name]?.length ?? 1);
  useEffect(() => { if (pets.every((count, i) => count >= needed[i])) unlock('gatos'); }, [pets, needed, unlock]);

  return (
    <ul className={styles.catList}>
      {items.map((item, i) => {
        const lines = game.reactions[names[i]] ?? [];
        const count = pets[i];
        const happy = count >= needed[i];
        return (
          <li key={item.title} data-reveal="up" style={{ '--i': i } as React.CSSProperties}>
            <h3>{item.title}</h3>
            <Paragraphs text={item.text} />
            <div className={styles.petRow}>
              <button type="button" className={styles.pet} data-happy={happy || undefined} onClick={() => setPets((list) => list.map((value, k) => (k === i ? Math.min(value + 1, needed[i]) : value)))}
                aria-label={game.pet(names[i])}>
                <Heart size={16} aria-hidden="true" />
                <span aria-hidden="true">{game.pet(names[i])}</span>
                {count > 0 && <span key={count} className={styles.petHeart} aria-hidden="true"><Heart size={18} /></span>}
              </button>
              <p className={styles.petLine} aria-live="polite">{count > 0 ? lines[Math.min(count, lines.length) - 1] : ''}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
