import { socials, type Social } from '@/lib/universe/socials';
import type { Draw2D } from '../assets/CanvasPlane';
import type { PartBuilder } from '../assets/PartBuilder';

/** BLOCKOUT da parede das redes. Telas desenhadas por nós: sem logotipos nem interfaces copiadas. */
type SocialId = Social['id'];
const perSocial = <T,>(make: (social: Social) => T) => Object.fromEntries(socials.map((social) => [social.id, make(social)])) as Record<SocialId, T>;

export const phoneFrames = perSocial(({ color }) => (b: PartBuilder) => {
  b.box([1.24, 2.16, 0.12], { at: [0, 1.5, 0], color: '#2B2522', r: 0.055, mat: 'satin' });
  b.box([1.34, 2.26, 0.06], { at: [0, 1.45, -0.03], color, r: 0.03, mat: 'glow' });
});

function button(ctx: CanvasRenderingContext2D, w: number, h: number, font: string, text: string) {
  ctx.fillStyle = '#14100E'; ctx.fillRect(w * 0.14, h * 0.905, w * 0.72, h * 0.068);
  ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.font = `700 ${w * 0.085}px ${font}`; ctx.fillText(text, w / 2, h * 0.94);
}
function title(ctx: CanvasRenderingContext2D, w: number, y: number, font: string, text: string, color = '#3C2446') {
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${w * 0.17}px ${font}`; ctx.fillText(text, w / 2, y, w * 0.9);
}
function play(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, disc: string, arrow: string) {
  ctx.fillStyle = disc; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = arrow; ctx.beginPath(); ctx.moveTo(x - r * 0.3, y - r * 0.48); ctx.lineTo(x + r * 0.55, y); ctx.lineTo(x - r * 0.3, y + r * 0.48); ctx.fill();
}

const art: Record<SocialId, Draw2D> = {
  // Grade de fotos
  instagram(ctx, w, h, fonts) {
    ctx.fillStyle = '#8E1B32'; ctx.beginPath(); ctx.arc(w / 2, h * 0.13, w * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF9EC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w * 0.18}px ${fonts.display}`; ctx.fillText('P', w / 2, h * 0.133);
    title(ctx, w, h * 0.265, fonts.body, 'Instagram');
    ['#8E1B32', '#D9C6DE', '#F0DEE2', '#8C7F8F', '#3C2446', '#8E1B32', '#5B0618', '#F0DEE2', '#8E1B32'].forEach((color, i) => {
      ctx.fillStyle = color; ctx.fillRect(w * (0.05 + (i % 3) * 0.305), h * (0.34 + Math.floor(i / 3) * 0.18), w * 0.29, h * 0.17);
    });
  },
  // Vídeo em pé com notas musicais
  tiktok(ctx, w, h, fonts) {
    ctx.fillStyle = '#14100E'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#D9C6DE'; ctx.beginPath(); ctx.ellipse(w / 2, h * 0.86, w * 0.5, h * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    title(ctx, w, h * 0.12, fonts.body, 'TikTok', '#FFF9EC');
    play(ctx, w / 2, h * 0.46, w * 0.22, '#FFF9EC', '#8E1B32');
    ctx.fillStyle = '#F0DEE2'; ctx.font = `700 ${w * 0.24}px ${fonts.body}`; ctx.fillText('♪', w * 0.2, h * 0.27); ctx.fillText('♫', w * 0.78, h * 0.3); ctx.fillText('♪', w * 0.82, h * 0.63);
  },
  // Cartão profissional
  linkedin(ctx, w, h, fonts) {
    ctx.fillStyle = '#5B0618'; ctx.fillRect(0, 0, w, h * 0.2);
    ctx.fillStyle = '#FFF9EC'; ctx.beginPath(); ctx.arc(w * 0.27, h * 0.2, w * 0.17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3C2446'; ctx.beginPath(); ctx.arc(w * 0.27, h * 0.2, w * 0.14, 0, Math.PI * 2); ctx.fill();
    title(ctx, w, h * 0.35, fonts.body, 'LinkedIn');
    [0.82, 0.66, 0.74].forEach((width, i) => { ctx.fillStyle = '#D9C6DE'; ctx.fillRect(w * 0.09, h * (0.42 + i * 0.045), w * width, h * 0.022); });
    ctx.fillStyle = '#F0DEE2'; ctx.fillRect(w * 0.07, h * 0.58, w * 0.86, h * 0.28);
    ctx.strokeStyle = '#3C2446'; ctx.lineWidth = w * 0.02;
    const dots = [[0.2, 0.78], [0.42, 0.66], [0.62, 0.77], [0.82, 0.64]];
    ctx.beginPath(); dots.forEach(([x, y], i) => (i ? ctx.lineTo(w * x, h * y) : ctx.moveTo(w * x, h * y))); ctx.stroke();
    ctx.fillStyle = '#8E1B32'; for (const [x, y] of dots) { ctx.beginPath(); ctx.arc(w * x, h * y, w * 0.055, 0, Math.PI * 2); ctx.fill(); }
  },
  // Lista de vídeos deitados
  youtube(ctx, w, h, fonts) {
    title(ctx, w, h * 0.09, fonts.body, 'YouTube');
    ['#3C2446', '#3C2446', '#F0DEE2'].forEach((color, i) => {
      const y = h * (0.16 + i * 0.245);
      ctx.fillStyle = color; ctx.fillRect(w * 0.08, y, w * 0.84, h * 0.185);
      play(ctx, w / 2, y + h * 0.092, w * 0.1, '#FFF9EC', color);
      ctx.fillStyle = '#D9C6DE'; ctx.fillRect(w * 0.08, y + h * 0.198, w * (0.7 - i * 0.12), h * 0.016);
    });
  }
};

export const phoneScreens = perSocial<Draw2D>(({ id, href }) => (ctx, w, h, fonts) => {
  ctx.fillStyle = '#FFF9EC'; ctx.fillRect(0, 0, w, h);
  art[id](ctx, w, h, fonts);
  button(ctx, w, h, fonts.body, href ? 'Me acompanhe' : 'Em breve');
});
