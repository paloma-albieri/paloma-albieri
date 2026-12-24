'use client';

import { useEffect } from 'react';

/**
 * Efeitos das páginas editoriais ("Quem é a Paloma?" e Social Media): cada bloco aparece uma vez ao entrar na tela
 * a linha da trajetória se desenha e a faixa de palavras desliza com a rolagem. Sem JavaScript, sem IntersectionObserver
 * ou com movimento reduzido, nada fica escondido: a página aparece pronta.
 */
export function QuemEffects() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-place]');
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
    const rows = page.querySelectorAll<HTMLElement>('[data-drift]');
    let frame = 0;
    const draw = () => {
      frame = 0;
      // Faixa de palavras: cada linha desliza para um lado conforme a página rola.
      rows.forEach((row) => {
        const box = row.getBoundingClientRect();
        const center = (box.top + box.height / 2) / window.innerHeight - 0.5;
        row.style.setProperty('--drift', (center * Number(row.dataset.drift)).toFixed(3));
      });
      if (!line) return;
      const box = line.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - box.top) / box.height));
      line.style.setProperty('--progress', progress.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();

    // Profundidade: fotos e cartões inclinam em 3D na direção do mouse, com um reflexo dourado.
    const tilts = matchMedia('(hover: hover) and (pointer: fine)').matches ? [...page.querySelectorAll<HTMLElement>('[data-tilt]')] : [];
    const tiltOff: (() => void)[] = tilts.map((element) => {
      const move = (event: PointerEvent) => {
        const box = element.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        element.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
        element.style.setProperty('--ry', `${(x * 11).toFixed(2)}deg`);
        element.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
        element.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
      };
      const leave = () => ['--rx', '--ry'].forEach((name) => element.style.removeProperty(name));
      element.addEventListener('pointermove', move);
      element.addEventListener('pointerleave', leave);
      return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); leave(); };
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer.disconnect();
      tiltOff.forEach((off) => off());
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      delete page.dataset.effects;
    };
  }, []);
  return null;
}
