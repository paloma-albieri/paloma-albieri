import raw from './content.json';
import type { ContactTopic, EstablishmentKey, PageContent, Product } from './types';

type OpenKey = Exclude<EstablishmentKey, 'pet' | 'pokercat'>;

export const mapContent = raw.map;
export const pages = raw.pages as unknown as Record<OpenKey, PageContent>;
export const products = raw.products as Product[];

export const constructionContent: Record<'pet' | 'pokercat', { title: string; kicker: string; text: string }> = {
  pet: { title: 'Mãe de Pet', kicker: 'vida real, com gatos',
    text: 'Aqui vai morar a parte do universo que não é trabalho: a rotina com os meus gatos, o processo e os dias comuns. Ainda em construção — porque a vida real também merece um endereço bonito.' },
  pokercat: { title: 'PokerCat', kicker: 'all in, com humor',
    text: 'O @all_in_pokercat é o meu canal de comentários do mundo do poker — cortes, reação e sarcasmo. O endereço dele neste mapa está em construção.' }
};

export const contactTopics: readonly { id: ContactTopic; label: string; message: string }[] = [
  { id: 'social', label: 'Social Media', message: 'AGENDA — Oi, Paloma! Quero saber mais sobre social media e assessoria estratégica para a minha empresa.' },
  { id: 'sites', label: 'Site', message: 'SITE — Oi, Paloma! Quero um orçamento de site para o meu negócio.' },
  { id: 'agente', label: 'Agente de IA', message: 'AGENTE — Oi, Paloma! Quero saber mais sobre agente de IA e automação para o meu negócio.' },
  { id: 'assessoria', label: 'Assessoria tecnológica', message: 'ASSESSORIA — Oi, Paloma! Quero saber mais sobre assessoria tecnológica para o meu negócio.' },
  { id: 'ugc', label: 'UGC', message: 'UGC — Oi, Paloma! Trabalho com uma marca e quero saber mais sobre conteúdo UGC.' },
  { id: 'geral', label: 'Outro assunto', message: 'AGENDA — Oi, Paloma! Vim pelo seu site e quero conversar sobre um projeto.' }
];

export function product(id: string): Product {
  const found = products.find((item) => item.id === id);
  if (!found) throw new Error(`Produto desconhecido: ${id}`);
  return found;
}

export function egg(page: OpenKey, label: string) {
  const found = pages[page].eggs.find((entry) => entry.label === label);
  if (!found) throw new Error(`Easter egg "${label}" não encontrado em ${page}`);
  return { text: found.text, fx: found.fx };
}
