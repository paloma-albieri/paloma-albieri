/** Cada sala é um arquivo à parte, baixado só quando o visitante decide entrar. */
export const roomLoaders = {
  sites: () => import('./SitesRoom'),
  inzaggi: () => import('./InzaggiRoom')
};
