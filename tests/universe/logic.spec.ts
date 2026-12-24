import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { asset, assetManifest } from '../../components/universe/assets/manifest';
import { poseFor } from '../../components/universe/characters/poses';
import { needIds, parseAnswers, receptionCopy, receptionHref, recommend, triageMessage } from '../../lib/content/concierge';
import { serviceDetails } from '../../lib/content/service-details';
import { serviceHref, services } from '../../lib/content/services';
import { locales } from '../../lib/i18n/config';
import { contactTopics, pages, products } from '../../lib/universe/content';
import { establishments } from '../../lib/universe/establishments';
import { hairCopy, hairStyles } from '../../lib/universe/hair';
import { directoryCopy, homeCopy } from '../../lib/universe/homeCopy';
import { homeZones } from '../../lib/universe/homeZones';
import { createWalker, obstacles, routeCollisions, routes, segmentHits, stepWalker } from '../../lib/universe/navigation';
import { sceneObjects } from '../../lib/universe/objects';
import { socialPage, socialRoom } from '../../lib/universe/socialCopy';
import { socials } from '../../lib/universe/socials';

const prototype = readFileSync('docs/universo-3d/prototipo/prototipo-universo-paloma.html', 'utf8');
/** Compara booleanos para uma falha não imprimir o HTML inteiro. */
const inPrototype = (text: string) => expect(prototype.includes(text), `no protótipo: ${text}`).toBe(true);

test('nenhuma rota de NPC atravessa obstáculos', () => {
  expect(routeCollisions(routes.plazaVisitor, 'city')).toEqual([]);
  expect(routeCollisions(routes.plazaCat, 'city')).toEqual([]);
  for (const route of [routes.eastSidewalk, routes.shopSidewalk, routes.southSidewalk, routes.crosser, routes.parkWalk, routes.riverWalk, routes.promenade]) expect(routeCollisions(route, 'city')).toEqual([]);
  expect(routeCollisions(routes.labTeam, 'sites')).toEqual([]);
  expect(routeCollisions(routes.socialTeam, 'social')).toEqual([]);
  expect(routeCollisions(routes.pokerGuest, 'pokercat')).toEqual([]);
  expect(routeCollisions(routes.ugcGuest, 'ugc')).toEqual([]);
  expect(routeCollisions(routes.kukkiGuest, 'kukki')).toEqual([]);
  expect(routeCollisions(routes.shopCat, 'inzaggi')).toEqual([]);
  expect(routeCollisions(routes.shopVisitor, 'inzaggi')).toEqual([]);
});

test('a checagem de colisão detecta uma rota ruim', () => {
  expect(segmentHits([-3, 0], [3, 0], { id: 'x', x: 0, z: 0, w: 1, d: 1 })).toBe(true);
  expect(segmentHits([-3, 2], [3, 2], { id: 'x', x: 0, z: 0, w: 1, d: 1 })).toBe(false);
  expect(segmentHits([-3, 0], [-2, 0], { id: 'x', x: 0, z: 0, w: 1, d: 1 })).toBe(false);
});

test('o personagem percorre a rota inteira sem entrar em obstáculos', () => {
  const route = routes.labTeam;
  const walker = createWalker(route);
  const visited = new Set<number>();
  const inside = new Set<string>();
  for (let i = 0; i < 60 * 90; i++) {
    stepWalker(walker, route, 1 / 60);
    visited.add(walker.target);
    for (const box of obstacles.sites) {
      if (Math.abs(walker.x - box.x) < box.w / 2 && Math.abs(walker.z - box.z) < box.d / 2) inside.add(box.id);
    }
  }
  expect([...inside]).toEqual([]);
  expect(visited.size).toBe(route.points.length);
});

test('todo objeto interativo tem id único, modelo no manifesto e alguma ação', () => {
  const all = Object.values(sceneObjects).flat();
  expect(new Set(all.map((item) => item.id)).size).toBe(all.length);
  for (const item of all) {
    expect(asset(item.model).id).toBe(item.model);
    expect(Object.keys(item.action).length).toBeGreaterThan(0);
  }
  expect(new Set(assetManifest.map((item) => item.id)).size).toBe(assetManifest.length);
});

test('cada produto da loja tem exatamente um objeto 3D', () => {
  const linked = sceneObjects.inzaggi.flatMap((item) => item.action.product ?? []);
  expect([...linked].sort()).toEqual(products.map((item) => item.id).sort());
});

test('todo prédio da praça leva a uma sala com objetos', () => {
  for (const { scene, key } of establishments) {
    const door = sceneObjects.city.find((item) => item.action.enter === key);
    expect(Boolean(door), key).toBe(scene !== null);
    if (scene) {
      expect(door?.id).toBe(`predio-${key}`);
      expect(sceneObjects[scene].length).toBeGreaterThan(0);
    }
  }
});

test('cada serviço oficial tem conteúdo completo em todos os idiomas', () => {
  const names = ['Diagnóstico Estratégico Digital', 'Sites & Experiências Web', 'Automação, IA & Processos', 'Sistemas & Produtos Digitais', 'Direção Digital'];
  expect(services.map(({ id }) => serviceDetails(id, 'pt').title)).toEqual(names);
  expect(new Set(services.map((item) => item.path)).size).toBe(services.length);
  for (const lang of locales) {
    for (const { id, path, episodes } of services) {
      const item = serviceDetails(id, lang);
      for (const text of [item.title, item.need, item.summary, item.seo.title, item.seo.description]) expect(text, `${lang}/${id}`).toBeTruthy();
      expect(item.method, `${lang}/${id}`).toHaveLength(3);
      expect(item.cases, `${lang}/${id}`).toHaveLength(episodes.length);
      expect(serviceHref(id, lang)).toBe(`/${lang}/${path}`);
      // O diagnóstico lista entregas na página própria, que já existia.
      if (id !== 'diagnostico') expect(item.deliverables.length, `${lang}/${id}`).toBeGreaterThan(0);
    }
  }
});

test('cada serviço oficial está ligado ao seu objeto na cena', () => {
  for (const { id, place } of services) {
    const object = sceneObjects[place.scene].find((item) => item.id === place.objectId);
    expect(object?.action.service, id).toBe(id);
  }
});

test('o concierge recomenda pelo sintoma e nunca pula a triagem', () => {
  expect(recommend({ needs: [], scope: null })).toBeNull();
  expect(recommend({ needs: ['web'], scope: null })).toBeNull();
  expect(recommend({ needs: ['web'], scope: 'claro' })).toEqual({ services: ['web'], diagnosis: false, track: 'presenca' });
  expect(recommend({ needs: ['sistemas', 'automacao'], scope: 'incerto' })).toEqual({ services: ['automacao', 'sistemas'], diagnosis: true, track: 'estrutura' });
  expect(recommend({ needs: ['web', 'sistemas'], scope: 'claro' })?.track).toBe('home');
  expect(recommend({ needs: ['incerto'], scope: null })).toEqual({ services: ['diagnostico'], diagnosis: true, track: 'home' });
});

test('as respostas da recepção sobrevivem à URL e ignoram valores inválidos', () => {
  const answers = { needs: ['web', 'direcao'] as const, scope: 'claro' as const };
  const url = new URL(receptionHref('pt', { needs: [...answers.needs], scope: answers.scope }), 'http://x');
  expect(parseAnswers(Object.fromEntries(url.searchParams))).toEqual({ needs: ['web', 'direcao'], scope: 'claro' });
  expect(parseAnswers({ necessidade: ['<script>', 'web'], escopo: 'outro' })).toEqual({ needs: ['web'], scope: null });
  expect(parseAnswers({})).toEqual({ needs: [], scope: null });
  expect(triageMessage({ needs: ['web'], scope: 'claro' }, 'pt')).toContain('Minha presença digital precisa gerar contatos melhores.');
});

test('os textos novos da recepção seguem as regras de copy do site', () => {
  for (const lang of locales) {
    const text = JSON.stringify(receptionCopy[lang]);
    expect(text).not.toMatch(/—|R\$\s*\d|¥\s*\d/);
    expect(triageMessage({ needs: [...needIds], scope: 'incerto' }, lang)).not.toContain('undefined');
  }
  expect(JSON.stringify(receptionCopy.pt)).not.toMatch(/essência|vitrine|jornada|soluções|ecossistema/i);
});

test('produtos, easter eggs, status e mensagens do protótipo foram preservados', () => {
  expect(products).toHaveLength(6);
  const tags = [...prototype.matchAll(/<[^>]*data-name="[^>]*>/g)].map((match) => match[0]);
  for (const { name, price, url } of products) {
    expect(tags.some((tag) => tag.includes(`data-name="${name}"`) && tag.includes(`data-price="${price}"`) && tag.includes(`data-url="${url}"`)), name).toBe(true);
  }
  // A casa da Paloma segue o TEXTOS-CASA.md oficial (teste abaixo); os outros lugares, o protótipo.
  const eggs = Object.entries(pages).filter(([key]) => key !== 'quem').flatMap(([, page]) => page.eggs.map((entry) => entry.text));
  const fromHouse = ['Tem café gelado, bolo e o petisco dos gatos!', 'Girando! O processo também é diversão.', 'Miau! (ele aprovou a visita)'];
  const original = [...prototype.matchAll(/data-egg="([^"]+)"/g)].map((match) => match[1]).filter((text) => !fromHouse.includes(text));
  expect(original.length + fromHouse.length).toBe([...prototype.matchAll(/data-egg="/g)].length);
  expect(eggs.sort()).toEqual(original.sort());
  for (const { message } of contactTopics) inPrototype(message);
  // Kukki Paper e PokerCat foram redefinidos pela Paloma: não vêm do protótipo.
  for (const { name, description, tag } of establishments.filter((item) => item.key !== 'kukki' && item.key !== 'pokercat')) {
    inPrototype(`<span class="name">${name}</span><span class="desc">${description}</span>`);
    inPrototype(tag);
  }
  expect(establishments.filter((item) => item.status === 'construction').map((item) => item.key)).toEqual(['kukki', 'pokercat']);
  // Ainda sem venda: nada de preço nem de link de compra.
  for (const page of [pages.pokercat, pages.kukki]) expect(JSON.stringify(page)).not.toMatch(/R\$|¥|https?:|kiwify|hotmart/i);
});

test('todo parágrafo e título do protótipo existe no conteúdo extraído', () => {
  const plain = (value: string) => value.replace(/<[^>]+>/g, '').replace(/\[([^[\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
  const extracted = plain(JSON.stringify(pages).replace(/\\"/g, '"'));
  // A página da Paloma agora segue o TEXTOS-CASA.md oficial, conferido no teste seguinte.
  const body = prototype.slice(prototype.indexOf('id="view-social"'), prototype.indexOf('id="view-soon"')).replace(/<svg[\s\S]*?<\/svg>/g, '');
  const missing = [...body.matchAll(/<(p|h1|h2|h3)(?: [^>]*)?>([\s\S]*?)<\/\1>/g)].map((match) => plain(match[2])).filter((text) => text && !text.startsWith('¥'))
    .filter((text) => !extracted.includes(text) && !products.some((product) => product.name === text));
  // Parágrafo retirado do protótipo; a página de Social Media usa socialCopy.ts, com os três serviços do catálogo.
  expect(missing.sort()).toEqual(['Gestão do perfil com calendário, roteiros e legendas pensados para busca e para venda — não para preencher grade.']);

});

test('cada texto do TEXTOS-CASA.md oficial está na casa e na página da Paloma', () => {
  // O álbum, o porta-chaves e o celular do YouTube saíram da casa a pedido da Paloma (os textos do álbum vivem na página escrita).
  const gone = ['Álbum', 'Porta-chaves', 'YouTube'];
  const skip = ['Abre', 'Fases'];
  const leaves: string[] = [];
  const collect = (value: unknown): void => {
    if (typeof value === 'string') leaves.push(value.replaceAll('*', ''));
    else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  collect([pages.quem, sceneObjects.quem, homeCopy, directoryCopy, homeZones, hairCopy, socials]);
  const found = (text: string) => leaves.some((leaf) => leaf.includes(text));
  const entries: { section: string; label: string; text: string }[] = [];
  let section = '';
  for (const line of readFileSync('docs/universo-3d/TEXTOS-CASA.md', 'utf8').replace(/\r\n/g, '\n').split('\n')) {
    const heading = /^#{2,3} (.+)$/.exec(line);
    const entry = /^- \*\*(.+?):\*\* ?(.*)$/.exec(line);
    if (heading) section = heading[1];
    else if (entry) entries.push({ section, label: entry[1], text: entry[2] });
    else if (line.startsWith('  ') && entries.length) {
      const last = entries[entries.length - 1];
      last.text += line.trim() ? line.trim() : '\n\n';
    }
  }
  const missing = entries.filter(({ section, label }) => !gone.includes(section) && !skip.includes(label))
    .map((entry) => ({ ...entry, text: entry.text.replace(/\n{3,}/g, '\n\n').trim() }))
    .filter(({ text }) => !found(text)).map(({ section, label, text }) => `${section} / ${label}: ${text.slice(0, 60)}`);
  expect(entries.length).toBeGreaterThan(150);
  expect(missing).toEqual([]);
  expect(hairStyles.map((style) => style.name).join(' · ')).toBe('Pontas vinho · Preto · Mechas rosa · Loiro · Mechas lilás · Mechas azuis · Acobreado');
});

test('cada texto do TEXTOS-SOCIAL-MEDIA.md está no estúdio e na página', () => {
  const leaves: string[] = [];
  const collect = (value: unknown): void => {
    if (typeof value === 'string') leaves.push(value.toLowerCase());
    else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  // 'Pedir orçamento' é o botão comum dos pop-ups (Dialogs.tsx), clicado em flows.spec.ts.
  collect(['Pedir orçamento', socialRoom.wall.join(' '), Object.values(socialPage.game.final).join(' '), socialRoom, socialPage, sceneObjects.social, pages.social.roomSign]);
  const everything = leaves.join('\n');
  const source = readFileSync('docs/universo-3d/TEXTOS-SOCIAL-MEDIA.md', 'utf8').replace(/\r\n/g, '\n');
  const lines = [...source.matchAll(/^(?:- |\s*\d\. )\*\*(.+?)\*\* ?(.*)$/gm)];
  const missing = lines.filter(([, label, text]) => {
    // Origem do texto ([Notion], [site]) é anotação; o que sobra é a copy.
    const parts = text.split(/\*\*\[[^\]]*\]\*\*/).map((part) => part.trim().toLowerCase()).filter(Boolean);
    return label !== 'Conquistas da página:' && !parts.every((part) => everything.includes(part) || (/^\d/.test(part) ? false : /chegou|escolheu|percorreu|abriu/.test(part)));
  }).map(([line]) => line);
  expect(lines.length).toBeGreaterThan(80);
  expect(missing).toEqual([]);
});

test('os estados de animação produzem poses distintas', () => {
  const poses = (['idle', 'walk', 'run', 'sit', 'interact', 'wave'] as const).map((state) => JSON.stringify(poseFor(state, 0.4)));
  expect(new Set(poses).size).toBe(6);
});
