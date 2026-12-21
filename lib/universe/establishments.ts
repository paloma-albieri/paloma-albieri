import type { Establishment, EstablishmentKey } from './types';

export const UNIVERSE_PATH = '/pt/universo';

/** Textos e status copiados do protótipo original (docs/universo-3d/prototipo). */
export const establishments: readonly Establishment[] = [
  { key: 'quem', number: '01', slug: 'quem-e-a-paloma', name: 'Quem é a Paloma', tag: 'Praça central', status: 'open', accent: '#86602B', contact: 'geral', scene: 'quem',
    description: 'A praça central: a história, a essência e todas as frentes num lugar só.' },
  { key: 'social', number: '02', slug: 'social-media', name: 'Social Media', tag: 'Aberto', status: 'open', accent: '#7A1226', contact: 'social', scene: 'social',
    description: 'Assessoria estratégica e social media para empresas que querem ser escolhidas.' },
  { key: 'sites', number: '03', slug: 'sites-e-sistemas', name: 'Sites e Sistemas', tag: 'Aberto', status: 'open', accent: '#0E4A3C', contact: 'sites', scene: 'sites',
    description: 'Sites, sistemas sob medida, agentes de IA, automação e assessoria tecnológica para o seu negócio.' },
  { key: 'ugc', number: '04', slug: 'ugc-creator', name: 'UGC Creator', tag: 'Aberto', status: 'open', accent: '#4E3262', contact: 'ugc', scene: null,
    description: 'Conteúdo criado para marcas — maquiagem, skincare, moda e tech. Portfólio em formação.' },
  { key: 'inzaggi', number: '05', slug: 'inzaggi-store', name: 'INZAGGI Store', tag: 'Aberto', status: 'open', accent: '#86602B', contact: 'geral', scene: 'inzaggi',
    description: 'O mundo dos gatinhos: a minha loja de produtos para gatos, já aberta — entre e clique nos produtinhos.' },
  { key: 'pet', number: '06', slug: 'mae-de-pet', name: 'Mãe de Pet', tag: 'Em construção', status: 'construction', accent: '#86602B', contact: 'geral', scene: null,
    description: 'A vida real com os meus gatos — a parte do universo que não é trabalho.' },
  { key: 'pokercat', number: '07', slug: 'pokercat', name: 'PokerCat', tag: 'Em construção', status: 'construction', accent: '#86602B', contact: 'geral', scene: null,
    description: 'O canal de comentários do mundo do poker, com humor e sarcasmo.' }
];

export function bySlug(slug: string): Establishment | undefined {
  return establishments.find((item) => item.slug === slug);
}

export function byKey(key: EstablishmentKey): Establishment {
  const found = establishments.find((item) => item.key === key);
  if (!found) throw new Error(`Estabelecimento desconhecido: ${key}`);
  return found;
}

export function hrefFor(key: EstablishmentKey): string {
  return `${UNIVERSE_PATH}/${byKey(key).slug}`;
}
