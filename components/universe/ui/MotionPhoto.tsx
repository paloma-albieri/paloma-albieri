'use client';

import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoId } from '@/lib/universe/photos';
import { Photo } from './Photo';
import styles from './quem.module.css';

interface Props {
  /** Foto final. É a que aparece sem JavaScript, com movimento reduzido ou economia de dados. */
  id: PhotoId;
  /** WebP animado que toca uma vez e termina igual à foto final. */
  clip: string;
  duration: number;
  /** Primeiro quadro, mostrado até a animação começar. */
  start: PhotoId;
  /** O primeiro quadro fica na frente da animação: a moeda cai atrás da Paloma. */
  startOnTop?: boolean;
  priority?: boolean;
}

/** Foto que ganha vida uma única vez, quando a pessoa chega nela. */
export function MotionPhoto({ id, clip, duration, start, startOnTop = false, priority }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'still' | 'waiting' | 'playing' | 'leaving'>('still');
  const [source, setSource] = useState<string>();

  useEffect(() => {
    const node = box.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!node || saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const abort = new AbortController();
    let blob: Blob | undefined;
    let url: string | undefined;
    let visible = false;
    const play = () => {
      if (!blob || !visible || url) return;
      // Endereço novo a cada visita: o navegador recomeça a animação do primeiro quadro.
      url = URL.createObjectURL(blob);
      setSource(url);
      enter.disconnect();
    };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      fetch(clip, { signal: abort.signal })
        .then((response) => (response.ok ? response.blob() : Promise.reject(new Error(String(response.status)))))
        .then((data) => { blob = data; setPhase('waiting'); play(); })
        .catch(() => { /* Sem a animação, fica a foto final. */ });
    }, { rootMargin: '900px 0px' });
    const enter = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; play(); }, { threshold: 0.45 });
    near.observe(node);
    enter.observe(node);
    return () => {
      abort.abort();
      near.disconnect();
      enter.disconnect();
      if (url) URL.revokeObjectURL(url);
    };
  }, [clip]);

  useEffect(() => {
    if (phase !== 'playing' && phase !== 'leaving') return;
    // Ao terminar, a animação se dissolve na foto final, que é mais nítida.
    const timer = window.setTimeout(() => setPhase(phase === 'playing' ? 'leaving' : 'still'), phase === 'playing' ? duration + 150 : 500);
    return () => window.clearTimeout(timer);
  }, [phase, duration]);

  const done = phase === 'still';
  return (
    <div ref={box} className={styles.motion} data-phase={phase}>
      <Photo id={id} className={styles.cutout} priority={priority} />
      {!done && (
        <div className={styles.layers} data-on-top={startOnTop} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos[start].url} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {source && <img className={styles.clip} src={source} alt="" onLoad={() => setPhase('playing')} />}
        </div>
      )}
    </div>
  );
}
