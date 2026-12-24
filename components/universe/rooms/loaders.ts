/** Cada cena é um arquivo à parte: a sala só é baixada quando o visitante decide entrar. */
export const roomLoaders = {
  city: () => import('../world/City'),
  quem: () => import('./QuemRoom'),
  social: () => import('./SocialRoom'),
  sites: () => import('./SitesRoom'),
  inzaggi: () => import('./InzaggiRoom'),
  kukki: () => import('./KukkiRoom'),
  ugc: () => import('./UgcRoom'),
  pokercat: () => import('./PokerCatRoom')
};
