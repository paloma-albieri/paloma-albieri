'use client';

import { useEffect } from 'react';

/**
 * Efeitos da página "Quem é a Paloma?": cada bloco aparece uma vez ao entrar na tela
 * e a linha da trajetória se desenha com a rolagem. Sem JavaScript, sem IntersectionObserver
 * ou com movimento reduzido, nada fica escondido: a página aparece pronta.
 */
export function QuemEffects() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-place="quem"]');
    if (!page || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    page.dataset.effects = 'on';

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-shown', 'true');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    page.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

    const line = page.querySelector<HTMLElement>('[data-timeline]');
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!line) return;
      const box = line.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - box.top) / box.height));
      line.style.setProperty('--progress', progress.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      delete page.dataset.effects;
    };
  }, []);
  return null;
}
