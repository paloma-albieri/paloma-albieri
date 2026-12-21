import { pages } from '@/lib/universe/content';
import type { Draw2D } from '../assets/CanvasPlane';

/** Texturas das telas. Só usam nomes e textos que já existem no conteúdo. */
function round(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

export const drawCode: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#0B2A24'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#123C33'; ctx.fillRect(0, 0, w * 0.2, h);
  const colors = ['#8BF3D0', '#F2C230', '#F0A7B2', '#CFE3D8'];
  for (let i = 0; i < 10; i++) {
    const indent = [0, 1, 2, 2, 3, 3, 2, 1, 1, 0][i];
    round(ctx, w * (0.26 + indent * 0.05), h * (0.09 + i * 0.085), w * (0.12 + ((i * 7) % 5) * 0.05), h * 0.035, h * 0.015, colors[i % 4]);
    if (i % 3) round(ctx, w * (0.55 + indent * 0.03), h * (0.09 + i * 0.085), w * 0.14, h * 0.035, h * 0.015, colors[(i + 1) % 4]);
  }
  for (let i = 0; i < 6; i++) round(ctx, w * 0.04, h * (0.1 + i * 0.11), w * 0.11, h * 0.03, h * 0.015, '#3B7F6D');
};

export const drawPreview: Draw2D = (ctx, w, h) => {
  ctx.fillStyle = '#F3ECDF'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1E6B5A'; ctx.fillRect(0, 0, w, h * 0.12);
  round(ctx, w * 0.07, h * 0.22, w * 0.42, h * 0.09, h * 0.02, '#0E4A3C');
  round(ctx, w * 0.07, h * 0.36, w * 0.36, h * 0.035, h * 0.01, '#B7A78C');
  round(ctx, w * 0.07, h * 0.42, w * 0.3, h * 0.035, h * 0.01, '#B7A78C');
  round(ctx, w * 0.07, h * 0.52, w * 0.2, h * 0.09, h * 0.045, '#E2856E');
  round(ctx, w * 0.56, h * 0.2, w * 0.37, h * 0.42, h * 0.04, '#CFE3D8');
  ctx.fillStyle = '#F2C230'; ctx.beginPath(); ctx.arc(w * 0.75, h * 0.4, h * 0.11, 0, Math.PI * 2); ctx.fill();
  ['#F0A7B2', '#E8CF9A', '#CFE3D8'].forEach((c, i) => round(ctx, w * (0.07 + i * 0.295), h * 0.72, w * 0.27, h * 0.2, h * 0.03, c));
};

export const drawProjects: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#0B2A24'; ctx.fillRect(0, 0, w, h);
  const items = pages.sites.sections.find((section) => section.kicker === 'Trabalhos e provas')?.principles ?? [];
  const accents = ['#F2C230', '#E2856E', '#8BF3D0', '#F0A7B2'];
  ctx.textBaseline = 'top';
  items.slice(0, 4).forEach((item, i) => {
    const x = w * (0.04 + (i % 2) * 0.47);
    const y = h * (0.07 + Math.floor(i / 2) * 0.45);
    round(ctx, x, y, w * 0.45, h * 0.41, h * 0.03, '#17463C');
    round(ctx, x + w * 0.025, y + h * 0.05, w * 0.05, h * 0.055, h * 0.012, accents[i]);
    ctx.fillStyle = '#FAF6EC';
    ctx.font = `700 ${h * 0.095}px ${fonts.display}`;
    wrap(ctx, item.title, w * 0.4).slice(0, 2).forEach((line, n) => ctx.fillText(line, x + w * 0.025, y + h * (0.145 + n * 0.1)));
  });
};

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) { lines.push(line); line = word; } else line = next;
  }
  return [...lines, line];
}

/** O fluxo é o passo a passo real do serviço. */
export const drawFlow: Draw2D = (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FDFBF5'; ctx.fillRect(0, 0, w, h);
  const steps = pages.sites.sections.flatMap((section) => section.steps ?? []).slice(0, 4);
  const colors = ['#F7C3CC', '#F6E3A6', '#CFE3D8', '#F5CDBB'];
  const spots = [[0.05, 0.1], [0.55, 0.1], [0.55, 0.58], [0.05, 0.58]];
  ctx.strokeStyle = '#1E6B5A'; ctx.lineWidth = h * 0.016; ctx.lineCap = 'round'; ctx.setLineDash([h * 0.03, h * 0.035]);
  ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.26); ctx.lineTo(w * 0.54, h * 0.26);
  ctx.moveTo(w * 0.75, h * 0.44); ctx.lineTo(w * 0.75, h * 0.56);
  ctx.moveTo(w * 0.54, h * 0.74); ctx.lineTo(w * 0.42, h * 0.74); ctx.stroke(); ctx.setLineDash([]);
  steps.forEach((step, i) => {
    const [x, y] = spots[i];
    round(ctx, w * x, h * y, w * 0.38, h * 0.32, h * 0.04, colors[i]);
    ctx.fillStyle = '#0E4A3C'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 ${h * 0.13}px ${fonts.display}`;
    ctx.fillText(step.title, w * (x + 0.19), h * (y + 0.17));
  });
};

export const drawNight: Draw2D = (ctx, w, h) => {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#1C2A55'); sky.addColorStop(0.65, '#41528A'); sky.addColorStop(1, '#8C7BA5');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#FFF1C9'; ctx.beginPath(); ctx.arc(w * 0.74, h * 0.22, h * 0.09, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 26; i++) ctx.fillRect(((i * 137) % 100) / 100 * w, ((i * 61) % 55) / 100 * h, 3, 3);
  for (let i = 0; i < 9; i++) {
    const x = (i / 9) * w; const top = h * (0.52 + ((i * 37) % 5) * 0.05); const bw = w * 0.12;
    ctx.fillStyle = i % 2 ? '#232F57' : '#2B3966'; ctx.fillRect(x, top, bw, h - top);
    ctx.fillStyle = '#FFD98A';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if ((i * 5 + r * 3 + c * 7) % 4 < 2) ctx.fillRect(x + bw * (0.18 + c * 0.26), top + h * (0.05 + r * 0.085), bw * 0.13, h * 0.035);
  }
};
