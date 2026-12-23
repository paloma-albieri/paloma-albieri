'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const CoinCanvas = dynamic(() => import('./HeroCoinCanvas'), { ssr: false });

/**
 * Moeda 3D atrás do retrato (o motivo da abertura: os vários lados da mesma pessoa).
 * Carrega só quando chega perto da tela, para de desenhar fora dela e fica parada com movimento reduzido.
 */
export function HeroCoin({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAnimate(!motion.matches);
    sync();
    motion.addEventListener('change', sync);
    if (!('IntersectionObserver' in window)) { setNear(true); setVisible(true); return () => motion.removeEventListener('change', sync); }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: '200px 0px' });
    observer.observe(element);
    return () => { observer.disconnect(); motion.removeEventListener('change', sync); };
  }, []);

  return <div ref={box} className={className} data-coin aria-hidden="true">{near && <CoinCanvas animate={animate} visible={visible} />}</div>;
}
