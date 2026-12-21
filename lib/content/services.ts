import type { Locale } from '@/lib/i18n/config';
import { servicesCopy } from '@/lib/site/services';

/**
 * Catálogo único dos serviços oficiais, usado pelas páginas convencionais e
 * pelo universo 3D. Os textos continuam em lib/site e nos dicionários: aqui só
 * se liga cada serviço ao seu endereço, objeto, URL e casos.
 */
export type ServiceId = 'diagnostico' | 'web' | 'automacao' | 'sistemas' | 'direcao';
export type ServiceTrack = 'home' | 'presenca' | 'estrutura';

export interface ServiceEntry {
  id: ServiceId;
  /** Caminho sem idioma. */
  path: string;
  /** Estabelecimento e objeto da cena onde o serviço aparece. */
  place: { establishment: 'recepcao' | 'sites'; scene: 'city' | 'sites'; objectId: string };
  track: ServiceTrack;
  /** IDs de portfolio.episodes. Vazio = ainda não há caso publicado. */
  episodes: readonly string[];
  /** false = página nova, fora dos buscadores e dos menus até a validação. */
  published: boolean;
}

export const services: readonly ServiceEntry[] = [
  { id: 'diagnostico', path: 'diagnostico', place: { establishment: 'recepcao', scene: 'city', objectId: 'mapa-diagnostico' }, track: 'home', episodes: [], published: true },
  { id: 'web', path: 'servicos/sites-experiencias-web', place: { establishment: 'sites', scene: 'sites', objectId: 'computadores' }, track: 'presenca', episodes: ['presence', 'global'], published: true },
  { id: 'automacao', path: 'servicos/automacao-ia-processos', place: { establishment: 'sites', scene: 'sites', objectId: 'robo' }, track: 'estrutura', episodes: ['structure'], published: false },
  { id: 'sistemas', path: 'servicos/sistemas-produtos-digitais', place: { establishment: 'sites', scene: 'sites', objectId: 'servidor' }, track: 'estrutura', episodes: [], published: false },
  { id: 'direcao', path: 'servicos/direcao-digital', place: { establishment: 'sites', scene: 'sites', objectId: 'quadro' }, track: 'presenca', episodes: [], published: false }
];

export interface ServiceSummary {
  title: string;
  /** O problema, na voz de quem procura ajuda. */
  need: string;
  summary: string;
  deliverables: readonly string[];
}

/** Posição de cada serviço em servicesCopy.fronts; um teste confere os nomes. */
const front: Record<Exclude<ServiceId, 'diagnostico'>, number> = { web: 0, automacao: 1, sistemas: 2, direcao: 3 };
const diagnosticTitle: Record<Locale, string> = { pt: 'Diagnóstico Estratégico Digital', jp: 'デジタル戦略診断' };

export function serviceById(id: ServiceId): ServiceEntry {
  const found = services.find((item) => item.id === id);
  if (!found) throw new Error(`Serviço desconhecido: ${id}`);
  return found;
}

export function serviceSummary(id: ServiceId, lang: Locale): ServiceSummary {
  const copy = servicesCopy[lang];
  if (id === 'diagnostico') {
    return { title: diagnosticTitle[lang], need: copy.diagnosticTitle, summary: copy.diagnosticText, deliverables: [] };
  }
  const { service, title, text, deliveries } = copy.fronts[front[id]];
  return { title: service, need: title, summary: text, deliverables: deliveries };
}

export const serviceHref = (id: ServiceId, lang: Locale) => `/${lang}/${serviceById(id).path}`;
export const triageHref = (track: ServiceTrack, lang: Locale) => `/${lang}/triagem${track === 'home' ? '' : `?track=${track}`}`;
