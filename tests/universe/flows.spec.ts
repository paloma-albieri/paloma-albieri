import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { establishments } from '../../lib/universe/establishments';
import { homeSocials } from '../../lib/universe/socials';
import { locate, more, open, position, waitScene } from './helpers';

const CITY = '/pt/universo';
const LAB = `${CITY}/sites-e-sistemas`;

test('praça → prédio → interior → objeto → praça, com o botão voltar', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');

  const building = await locate(page, 'predio-sites');
  await page.mouse.move(building.x, building.y);
  await expect(page.getByText('Entrar', { exact: true })).toBeVisible();
  await page.mouse.click(building.x, building.y);
  await expect(page).toHaveURL(new RegExp(LAB));
  await waitScene(page, 'sites');

  const robot = await locate(page, 'robo');
  await page.mouse.click(robot.x, robot.y);
  const panel = page.getByRole('dialog', { name: 'Automação, IA & Processos' });
  await expect(panel).toContainText('Minha operação perde tempo com tarefas repetidas.');
  await expect(panel).toContainText('Olá! Posso agendar isso pra você.');
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();

  await page.getByRole('link', { name: 'Voltar à praça' }).click();
  await waitScene(page, 'city');
  await page.goBack();
  await waitScene(page, 'sites');
  await page.goBack();
  await waitScene(page, 'city');
  expect(errors).toEqual([]);
});

test('INZAGGI Store: entrar pela praça, abrir um produto e chegar ao link da loja', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const building = await locate(page, 'predio-inzaggi');
  await page.mouse.click(building.x, building.y);
  await expect(page).toHaveURL(/inzaggi-store/);
  await waitScene(page, 'inzaggi');
  const panels = [['mochila-gatos', 'Mochila transportadora para gatos', '¥8.980'], ['cama-patinha', 'Cama arranhador patinha', '¥6.980']];
  for (const [id, name, price] of panels) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    const panel = page.getByRole('dialog', { name });
    await expect(panel).toContainText(price);
    // Só confere o destino: o teste não abre a loja.
    await expect(panel.getByRole('link', { name: 'Comprar na loja' })).toHaveAttribute('href', /^https:\/\/inzaggistore\.com\/en\/products\//);
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  }
  const bed = await locate(page, 'cama-patinha');
  await page.mouse.click(bed.x, bed.y);
  await page.getByRole('link', { name: 'Ver todos os produtos' }).click();
  await expect(page.getByRole('heading', { name: 'Os queridinhos dos gatinhos' })).toBeInViewport();
  // Duas voltas seguidas, com a página ainda rolada: a praça precisa abrir mesmo assim.
  await page.goBack();
  await page.goBack();
  await waitScene(page, 'city');
  expect(errors).toEqual([]);
});

test('Quem é a Paloma: entrar na casinha, mexer nos objetos e conhecer a Paloma', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const house = await locate(page, 'predio-quem');
  await page.mouse.click(house.x, house.y);
  await expect(page).toHaveURL(/quem-e-a-paloma/);
  await waitScene(page, 'quem');
  for (const [id, text] of [['geladeira', 'Pode pegar um docinho! Só cuidado com os sachês.'], ['cafeteira', 'Café, chocolate e felicidade na mesma xícara.'], ['paloma-casa', 'Entre, fique à vontade!'], ['pole', 'Girando! As tarefas podem esperar alguns segundos.'], ['gato-casa', 'Miau! Humano aprovado. Agora, cadê o petisco?']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    await expect(page.getByText(text).first()).toBeVisible();
    // Alguns objetos também abrem um painel: fecha antes do próximo clique
    if (await page.getByRole('dialog').count()) await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
  const shelf = await locate(page, 'estante-livros');
  await page.mouse.click(shelf.x, shelf.y);
  await more(page);
  const panel = page.getByRole('dialog', { name: 'Autenticidade não é enfeite. É estratégia.' });
  await expect(panel).toContainText('A primeira marca em que aplico aquilo que acredito é a minha.');
  await expect(panel.getByText('Como eu penso', { exact: true })).toBeVisible();
  await expect(panel).not.toContainText('*');
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  expect(errors).toEqual([]);
});

test('casa da Paloma: história, gatos, fotos e o espelho que muda o cabelo', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}/quem-e-a-paloma?debug=1`);
  await waitScene(page, 'quem');
  for (const [id, title, text] of [
    ['gato-oruin', 'O departamento de segurança.', 'Sua solicitação de carinho está em análise.'],
    ['gato-maron', 'O diplomata da família.', 'adora dormir grudadinho em mim'],
    ['gato-casa', 'O departamento de relações públicas.', 'expectativa de vida preocupantemente curta'],
    ['mala', 'Aventureira, com algumas condições.', 'dormir ao ar livre'],
    ['pole', 'Delicadeza também exige força.', 'me conectar com meu próprio corpo']
  ]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    await more(page);
    const panel = page.getByRole('dialog', { name: title });
    await expect(panel).toContainText(text);
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
  }
  const wall = await locate(page, 'quadro-gatos');
  await page.mouse.click(wall.x, wall.y);
  await more(page);
  const photo = page.getByRole('dialog').getByRole('img', { name: /Kukki, Oruin e Maron sentados/ });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  const portrait = await locate(page, 'retrato-sobre-mim');
  await page.mouse.click(portrait.x, portrait.y);
  await more(page);
  const about = page.getByRole('dialog', { name: 'Muitas versões. Uma só Paloma.' });
  await expect(about).toContainText('Brasileira no Japão. Formada em Marketing');
  await expect(about.getByText('Por trás de tudo isso', { exact: true })).toBeVisible();
  await expect(about.getByRole('link', { name: 'Como cheguei até aqui' })).toHaveAttribute('href', '#minha-historia');
  await expect(about.getByRole('img', { name: /Paloma olhando por cima do ombro/ })).toBeVisible();
  await page.keyboard.press('Escape');
  const player = await locate(page, 'toca-discos');
  for (const line of ['Essa é para as ARMYs. O surto coletivo está autorizado.', 'Ferrugem? Pronto, agora a sala virou uma roda de pagode.']) {
    await page.mouse.click(player.x, player.y);
    await expect(page.getByText(line).first()).toBeVisible();
  }
  await expect(page.getByRole('switch', { name: 'Colocar uma trilha sonora' })).toHaveAttribute('aria-checked', 'true');
  const mirror = await locate(page, 'espelho');
  await page.mouse.click(mirror.x, mirror.y);
  const hair = page.getByRole('dialog', { name: 'Meu cabelo também tem personalidade própria.' });
  await expect(hair.getByRole('button', { name: 'Pontas vinho' })).toHaveAttribute('aria-pressed', 'true');
  await hair.getByRole('button', { name: 'Mechas azuis' }).click();
  await expect(hair.getByRole('button', { name: 'Mechas azuis' })).toHaveAttribute('aria-pressed', 'true');
  await expect(hair.getByRole('button', { name: 'Pontas vinho' })).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});

test('página da Paloma: os dois lados, com as fotos sem fundo', async ({ page }) => {
  await open(page, `${CITY}/quem-e-a-paloma`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1, name: 'Eu nunca coube em uma única definição.' })).toBeAttached();
  await expect(page.getByRole('heading', { level: 3, name: 'Delicadeza.' })).toBeAttached();
  // Seções com âncora estável (o retrato da casa leva a #minha-historia).
  for (const id of ['minha-historia', 'o-que-eu-faco', 'como-trabalho', 'alem-das-telas', 'meus-gatos', 'meu-universo', 'contato']) {
    await expect(page.locator(`section#${id} h2`)).toHaveCount(1);
  }
  await expect(page.getByRole('link', { name: 'Conheça minha história' })).toHaveAttribute('href', '#minha-historia');
  await expect(page.getByRole('link', { name: 'Conheça o que eu faço' })).toHaveAttribute('href', '#o-que-eu-faco');
  for (const [name, href] of [['Conheça Social Media', '/pt/universo/social-media'], ['Conheça Sites e Sistemas', '/pt/universo/sites-e-sistemas'], ['Conheça UGC Creator', '/pt/universo/ugc-creator'], ['Voltar à praça e explorar o Universo', '/pt/universo']]) {
    await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  // A página é apresentação pessoal: sem catálogo de empreendimentos nem detalhes do antigo empregador.
  const article = page.locator('article[data-place="quem"]');
  await expect(article).not.toContainText(/Kukki Paper|PokerCat|INZAGGI|setores/);
  // Chamada final: os três canais, cada um com o seu destino.
  for (const [name, href] of [['Conversar pelo Instagram', 'https://www.instagram.com/paloma.albieri/'], ['Conversar pelo WhatsApp', 'https://wa.me/817020122563'], ['Enviar um e-mail', 'mailto:contato@palomaalbieri.com']]) {
    await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await expect(page.getByRole('link', { name: 'Conversar pelo WhatsApp', exact: true })).toHaveAttribute('target', '_blank');
  for (const name of [/Paloma sentada, de blazer/, /Kukki, Oruin e Maron/]) {
    const photo = page.getByRole('img', { name });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('página da Paloma: as fotos ganham vida uma vez e terminam na foto final', async ({ page }) => {
  for (const [name, clip] of [[/Kukki, Oruin e Maron/, 'gatos-entrada']] as const) {
    // Vigia antes de abrir: o vídeo pode carregar assim que a página abre.
    const loaded = page.waitForResponse((response) => response.url().includes(clip) && response.ok());
    await open(page, `${CITY}/quem-e-a-paloma`);
    const box = page.locator('[data-phase]').filter({ has: page.getByRole('img', { name }) });
    await box.scrollIntoViewIfNeeded();
    await loaded;
    await expect(box).toHaveAttribute('data-phase', 'playing');
    await expect(box).toHaveAttribute('data-phase', 'still');
    await expect(box.locator('img')).toHaveCount(1);
  }
});

test('página da Paloma: o café do inventário enche a energia, um gomo por vez, até ficar cheia', async ({ page }) => {
  await open(page, `${CITY}/quem-e-a-paloma`);
  const meter = page.getByRole('meter', { name: 'Energia' });
  const coffee = page.getByRole('button', { name: 'Tomar um café e recarregar a energia' });
  await expect(meter).toHaveAttribute('aria-valuenow', '7');
  await expect(page.getByText('Jogadora 1')).toHaveCount(0);
  await coffee.click();
  await expect(meter).toHaveAttribute('aria-valuenow', '8');
  await coffee.click();
  await coffee.click();
  await expect(meter).toHaveAttribute('aria-valuetext', 'Energia cheia');
  // Cheia: o café fica desativado e a barra não passa do máximo.
  await coffee.click({ force: true });
  await expect(meter).toHaveAttribute('aria-valuenow', '10');
});

test('página da Paloma: as cartas de dois lados viram e, todas descobertas, liberam a conquista', async ({ page }) => {
  await open(page, `${CITY}/quem-e-a-paloma`);
  const cards = page.getByRole('button', { name: /^Virar a carta/ });
  await expect(cards).toHaveCount(6);
  await cards.first().click();
  await expect(cards.first()).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#alem-das-telas').getByText('1/6')).toBeVisible();
  for (let i = 1; i < 6; i++) await cards.nth(i).click();
  await expect(page.locator('#alem-das-telas').getByRole('status').filter({ hasText: 'Conquista desbloqueada' })).toBeVisible();
  // Virar de volta não apaga o que já foi descoberto.
  await cards.first().click();
  await expect(cards.first()).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#alem-das-telas').getByText('6/6')).toBeVisible();
});

test('página da Paloma: cada seção tem uma missão; as seis conquistas zeram a página', async ({ page }) => {
  await open(page, `${CITY}/quem-e-a-paloma`);
  const coffee = page.getByRole('button', { name: 'Tomar um café e recarregar a energia' });
  for (let i = 0; i < 3; i++) await coffee.click();
  await expect(page.getByText('Cafeína em dia').first()).toBeVisible();
  await page.locator('#o-que-eu-faco').scrollIntoViewIfNeeded();
  for (const gem of await page.getByRole('button', { name: /Coletar a joia/ }).all()) await gem.click();
  for (const skill of await page.locator('#como-trabalho summary').all()) await skill.click();
  for (const card of await page.getByRole('button', { name: /^Virar a carta/ }).all()) await card.click();
  for (const [name, times] of [['Kukki', 1], ['Oruin', 3], ['Maron', 1]] as const) {
    for (let i = 0; i < times; i++) await page.getByRole('button', { name: `Fazer carinho no ${name}` }).click();
  }
  await expect(page.getByText('Oruin aceitou o carinho. Você subiu algumas posições na lista de espera.')).toBeVisible();
  // A trajetória conta quando a leitura passa do fim dela.
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await expect(page.getByRole('status').filter({ hasText: 'Página zerada' })).toBeVisible();
  await page.getByRole('button', { name: /conquistas: 6 de 6/ }).click();
  await expect(page.locator('#quem-conquistas li[data-done]')).toHaveCount(6);
});

test('página da Paloma: com movimento reduzido, só as fotos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const clips: string[] = [];
  page.on('request', (request) => { if (/moeda-caindo|gatos-entrada/.test(request.url())) clips.push(request.url()); });
  await open(page, `${CITY}/quem-e-a-paloma`);
  await page.getByRole('img', { name: /Kukki, Oruin e Maron/ }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  expect(clips).toEqual([]);
  for (const box of await page.locator('[data-phase]').all()) await expect(box).toHaveAttribute('data-phase', 'still');
});

test('casa da Paloma: cômodos, interruptores e os gatos que atendem ao chamado', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}/quem-e-a-paloma?debug=1`);
  await waitScene(page, 'quem');
  const rooms = page.getByRole('navigation', { name: 'Cômodos da casa' });
  await rooms.getByRole('button', { name: 'Escritório' }).click();
  await expect(page.getByText('Onde a curiosidade vira estratégia e as ideias viram projetos.')).toBeVisible();
  await expect(rooms.getByRole('button', { name: 'Escritório' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Redefinir câmera' }).click();
  await expect(rooms.getByRole('button', { name: 'Casa toda' })).toHaveAttribute('aria-pressed', 'true');

  for (const name of ['Modo noturno', 'Colocar uma trilha sonora']) {
    const toggle = page.getByRole('switch', { name });
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
  }
  await expect(page.locator('[data-scene="quem"]')).toHaveAttribute('data-night', 'true');
  await page.getByRole('switch', { name: 'Colocar uma trilha sonora' }).click();

  const kukki = await position(page, 'corrida-#E5A05A');
  await page.getByRole('button', { name: 'Convocar a diretoria' }).click();
  await expect(page.getByText('Kukki! Oruin! Maron! Reunião extraordinária. Temos petiscos!').first()).toBeVisible();
  await expect.poll(async () => {
    const now = await position(page, 'corrida-#E5A05A');
    return Math.hypot(now![0] - kukki![0], now![2] - kukki![2]);
  }).toBeGreaterThan(0.8);
  expect(errors).toEqual([]);
});

test('casa da Paloma: qualidades em objetos e caminho para o Instagram', async ({ page }) => {
  await open(page, `${CITY}/quem-e-a-paloma?debug=1`);
  await waitScene(page, 'quem');
  for (const [id, title] of [['quebra-cabeca', 'Antes de montar, eu observo as peças.'], ['ferramentas', 'Não sou apenas a pessoa das ideias.'], ['telescopio', 'Minha pergunta favorita é: por quê?'], ['atelie', 'Bonito, sim. Sem propósito, não.'], ['globo', 'Estou no Japão. Você não precisa estar.']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    await more(page);
    await expect(page.getByRole('dialog', { name: title })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  // Na casa, os pop-ups têm moldura de jogo e contam as descobertas.
  // O clique mostra primeiro o balão; o pop-up só abre no "Saiba mais".
  await page.mouse.click((await locate(page, 'globo')).x, (await locate(page, 'globo')).y);
  await expect(page.getByText('E aí, de onde vem nosso próximo projeto?').first()).toBeVisible();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await more(page);
  await expect(page.locator('dialog[open]')).toHaveAttribute('data-theme', 'jogo');
  await expect(page.getByRole('meter', { name: 'Descobertas na casa' })).toHaveAttribute('aria-valuenow', '5');
  await page.keyboard.press('Escape');
  const phone = await locate(page, 'celular-instagram');
  await page.mouse.click(phone.x, phone.y);
  await more(page);
  // Só confere o destino: o teste não abre o Instagram.
  await expect(page.getByRole('dialog').getByRole('link', { name: /Abrir o meu Instagram/ })).toHaveAttribute('href', 'https://www.instagram.com/paloma.albieri');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  for (const { id, name, href } of homeSocials.filter((item) => item.id !== 'instagram')) {
    const spot = await locate(page, `celular-${id}`);
    await page.mouse.click(spot.x, spot.y);
    await more(page);
    const dialog = page.getByRole('dialog', { name: `Me acompanhe no ${name}` });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link')).toHaveCount(href ? 1 : 0);
    if (href) await expect(dialog.getByRole('link')).toHaveAttribute('href', href);
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
});

test('Social Media: entrar pela praça, entender cada objeto e pedir orçamento', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const studio = await locate(page, 'predio-social');
  await page.mouse.click(studio.x, studio.y);
  await expect(page).toHaveURL(/social-media/);
  await waitScene(page, 'social');
  for (const [id, text] of [['cesto-posts', 'Atrair gente nova?'], ['espelho-perfil', 'vai embora sem avisar'], ['bussola', 'um objetivo principal'], ['calendario', 'com um motivo'], ['claquete', 'eu oriento e reviso'], ['grafico', 'depois do clique']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    // O clique mostra só o balão; a resposta abre no "Saiba mais".
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await more(page);
    await expect(page.locator('dialog[open]')).toContainText(text);
    await expect(page.locator('dialog[open]')).not.toContainText('*');
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  const table = await locate(page, 'mesa-social');
  await page.mouse.click(table.x, table.y);
  await more(page);
  for (const service of ['Consultoria', 'Assessoria', 'Gestão']) await expect(page.locator('dialog[open]')).toContainText(service);
  await expect(page.getByRole('meter', { name: 'Descobertas no estúdio' })).toHaveAttribute('aria-valuenow', '7');
  await page.locator('dialog[open]').getByRole('button', { name: 'Pedir orçamento' }).click();
  await expect(page.getByRole('dialog', { name: 'Pedir orçamento' })).toContainText('Quer que eu te chame?');
  expect(errors).toEqual([]);
});

test('página de Social Media: escolher o que mudar, abrir os serviços e completar as quatro conquistas', async ({ page }) => {
  await open(page, `${CITY}/social-media`);
  const article = page.locator('[data-place="social"]');
  await expect(article.getByRole('heading', { level: 1 })).toHaveText('Publicar é apenas uma parte do trabalho.');
  await article.locator('summary', { hasText: 'Chamam, mas não fecham.' }).click();
  await expect(article.getByText('Mais posts podem não resolver isso.')).toBeVisible();
  await article.locator('summary', { hasText: 'Quem compra não volta.' }).click();
  await expect(article.getByText('Mais posts podem não resolver isso.')).toBeHidden();
  for (const summary of await article.locator('#servicos summary').all()) await summary.click();
  await expect(article.getByText('Você envia os materiais e aprova o calendário.')).toBeVisible();
  await expect(article).not.toContainText(/R\$|¥|US\$/);
  await article.locator('#contato').scrollIntoViewIfNeeded();
  await expect(article.getByText('Estratégia completa.')).toBeVisible();
  await expect(article).not.toContainText('prova viva');
  await expect(article.locator('#contato').getByRole('link', { name: 'Escolher um horário' })).toHaveAttribute('href', /calendar\.google\.com/);
});

test('estúdio de Social Media: cantos, interruptores e o Maron que atende ao chamado', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}/social-media?debug=1`);
  await waitScene(page, 'social');
  const corners = page.getByRole('navigation', { name: 'Cantos do estúdio' });
  for (const [name, text] of [['Gravação', 'Um roteiro, uma luz boa e a coragem de apertar o botão.'], ['Conversa', 'O melhor lugar para contar o que está travando.']]) {
    await corners.getByRole('button', { name }).click();
    await expect(page.getByText(text)).toBeVisible();
  }
  await page.getByRole('button', { name: 'Redefinir câmera' }).click();
  await expect(corners.getByRole('button', { name: 'Estúdio todo' })).toHaveAttribute('aria-pressed', 'true');
  for (const name of ['Modo noturno', 'Colocar uma trilha sonora']) {
    const toggle = page.getByRole('switch', { name });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
  }
  await expect(page.locator('[data-scene="social"]')).toHaveAttribute('data-night', 'true');
  await expect(page.getByText('Som na caixa. Se sair dancinha, foi pesquisa de campo.').first()).toBeVisible();
  await page.getByRole('switch', { name: 'Colocar uma trilha sonora' }).click();
  const maron = await position(page, 'corrida-#7E6B57');
  await page.getByRole('button', { name: 'Convocar o diretor' }).click();
  await expect(page.getByText('Maron! Reunião de pauta. Tem petisco!').first()).toBeVisible();
  await expect.poll(async () => {
    const now = await position(page, 'corrida-#7E6B57');
    return Math.hypot(now![0] - maron![0], now![2] - maron![2]);
  }).toBeGreaterThan(0.8);
  expect(errors).toEqual([]);
});

test('recepção: Social Media aparece entre os endereços', async ({ page }) => {
  await page.goto(`${CITY}/recepcao`);
  await expect(page.locator('main, body').first().getByRole('link', { name: /Social Media/ }).last()).toHaveAttribute('href', '/pt/universo/social-media');
});

test('contato de Social Media: sem JavaScript, os canais funcionam e nenhum dado vai para o endereço', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${CITY}/social-media`);
  const contact = page.locator('#contato');
  await expect(contact.getByRole('link', { name: 'Escolher um horário' })).toBeVisible();
  await expect(contact.getByRole('link', { name: 'WhatsApp', exact: true })).toBeVisible();
  await expect(contact.locator('form')).toHaveAttribute('method', 'POST');
  await expect(contact.locator('form button')).toBeDisabled();
  await context.close();
});

test('contato de Social Media: a bússola preenche o pedido, que segue pelo canal escolhido', async ({ page }) => {
  // Nenhum envio real: a resposta do servidor é simulada.
  const sent: URLSearchParams[] = [];
  let status = 500;
  await page.route('**/__forms.html', (route) => { sent.push(new URLSearchParams(route.request().postData() ?? '')); return route.fulfill({ status, body: '' }); });
  await open(page, `${CITY}/social-media`);
  const contact = page.locator('#contato');
  await page.locator('#o-que-mudar summary', { hasText: 'Me seguem, mas não chamam.' }).click();
  await page.getByRole('link', { name: 'Quero resolver isso' }).click();
  await expect(contact.getByRole('radio', { name: 'Me seguem, mas não chamam.' })).toBeChecked();
  expect(decodeURIComponent(await contact.getByRole('link', { name: 'WhatsApp', exact: true }).getAttribute('href') ?? '')).toContain('Me seguem, mas não chamam.');
  await contact.getByLabel('Seu nome').fill('Teste');
  await contact.getByRole('radio', { name: 'E-mail' }).check();
  await contact.getByLabel('Seu e-mail').fill('teste@example.com');
  await contact.getByRole('button', { name: 'Me responde por e-mail' }).click();
  expect(sent).toHaveLength(0);
  await contact.getByRole('checkbox').check();
  await contact.getByRole('button', { name: 'Me responde por e-mail' }).click();
  await expect(contact.getByRole('link', { name: 'Enviar pelo WhatsApp' })).toBeVisible();
  status = 200;
  await contact.getByRole('button', { name: 'Me responde por e-mail' }).click();
  await expect(contact.getByRole('status')).toContainText('Eu te respondo por e-mail');
  const body = Object.fromEntries(sent[1]);
  expect(body).toMatchObject({ 'form-name': 'contact', name: 'Teste', track: 'social', preferred_contact: 'E-mail', email: 'teste@example.com', information_consent: 'yes' });
  expect(body.message).toContain('Me seguem, mas não chamam.');
  const registered = readFileSync('public/__forms.html', 'utf8');
  for (const field of Object.keys(body)) expect(registered).toContain(`name="${field}"`);
});

test('PokerCat: entrar no estúdio e abrir aulas, podcast e produtos sem venda', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const studio = await locate(page, 'predio-pokercat');
  await page.mouse.click(studio.x, studio.y);
  await expect(page).toHaveURL(/pokercat/);
  await waitScene(page, 'pokercat');
  for (const [id, text] of [['tela-canal', 'estreia em breve'], ['lousa', 'ordem das mãos'], ['podcast', 'sentam na poltrona'], ['reviews', 'O gato testa'], ['mesa-poker', 'sarcasmo de gato'], ['guia-basico', 'Em breve'], ['stickers', 'Em breve']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toContainText(text);
    await expect(dialog).not.toContainText('*');
    await expect(dialog.getByRole('link', { name: /all_in_pokercat/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  const cat = await locate(page, 'pokercat');
  await page.mouse.click(cat.x, cat.y);
  await expect(page.getByText('Eu sou o All-in.').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('UGC Creator: entrar, ler cada área e chamar para trabalhar', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const studio = await locate(page, 'predio-ugc');
  await page.mouse.click(studio.x, studio.y);
  await expect(page).toHaveURL(/ugc-creator/);
  await waitScene(page, 'ugc');
  for (const [id, text] of [['penteadeira', 'na luz do dia'], ['skincare', 'Pele de verdade tem textura'], ['arara', 'Eu visto, ando, sento'], ['bancada-tech', 'ficha técnica'], ['telas-ugc', 'primeira marca de beleza'], ['caixa-produto', 'Antes e depois'], ['passo-a-passo', 'Briefing']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    await expect(page.locator('dialog[open]')).toContainText(text);
    await expect(page.locator('dialog[open]')).not.toContainText('*');
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  const table = await locate(page, 'mesa-ugc');
  await page.mouse.click(table.x, table.y);
  await expect(page.locator('dialog[open]')).toContainText('conteúdo UGC');
  expect(errors).toEqual([]);
});

test('Kukki Paper: entrar na loja em preparação e abrir cada categoria', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const shop = await locate(page, 'predio-kukki');
  await page.mouse.click(shop.x, shop.y);
  await expect(page).toHaveURL(/kukki-paper/);
  await waitScene(page, 'kukki');
  for (const [id, text] of [['mural-adesivos', 'trocar e colecionar'], ['album', 'guardar a coleção'], ['journaling', 'pequeno ritual'], ['pote-canetas', 'desenhar com cor'], ['sensorial', 'formas macias'], ['fitas', 'carimbos'], ['mesa-kawaii', 'mesa arrumada'], ['balcao-kukki', 'está em preparação']]) {
    const spot = await locate(page, id);
    await page.mouse.click(spot.x, spot.y);
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toContainText(text);
    await expect(dialog).not.toContainText('*');
    await expect(dialog.getByRole('link')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('o telão do Digital Lab leva ao portfólio', async ({ page }) => {
  await open(page, `${LAB}?debug=1`);
  await waitScene(page, 'sites');
  const screen = await locate(page, 'telao');
  await page.mouse.click(screen.x, screen.y);
  await page.getByRole('dialog').getByRole('link', { name: 'Ver portfólio' }).click();
  await expect(page).toHaveURL(/\/pt\/portfolio$/);
});

test('arrastar move a câmera e não entra no prédio; redefinir desfaz', async ({ page }) => {
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const before = await locate(page, 'predio-sites');
  await page.mouse.move(before.x, before.y);
  await page.mouse.down();
  await page.mouse.move(before.x + 160, before.y + 40, { steps: 8 });
  await page.mouse.up();
  await expect.poll(async () => (await locate(page, 'predio-sites')).x).toBeGreaterThan(before.x + 60);
  const zoom = await page.evaluate(() => window.__universe!.zoom());
  await page.getByRole('button', { name: 'Aproximar' }).click();
  await expect.poll(() => page.evaluate(() => window.__universe!.zoom())).toBeGreaterThan(zoom * 1.2);
  await page.getByRole('button', { name: 'Redefinir câmera' }).click();
  await expect.poll(async () => Math.abs((await locate(page, 'predio-sites')).x - before.x)).toBeLessThan(3);
  await expect(page).toHaveURL(new RegExp(`${CITY}\\?`));
});

test('o NPC anda pela sala', async ({ page }) => {
  await open(page, `${LAB}?debug=1`);
  await waitScene(page, 'sites');
  const start = await position(page, 'npc-labTeam');
  await expect.poll(async () => {
    const now = await position(page, 'npc-labTeam');
    return Math.hypot(now![0] - start![0], now![2] - start![2]);
  }).toBeGreaterThan(0.8);
});

test('a mensagem de contato do protótipo continua sendo copiada', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, LAB);
  await waitScene(page, 'sites');
  await page.getByRole('button', { name: 'Pedir orçamento' }).first().click();
  const sheet = page.getByRole('dialog', { name: 'Pedir orçamento' });
  await expect(sheet).toContainText('SITE — Oi, Paloma!');
  await sheet.getByRole('button', { name: 'Agente de IA' }).click();
  await sheet.getByRole('button', { name: 'Copiar mensagem' }).click();
  await expect(sheet.getByRole('status')).toContainText('Copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('AGENTE — Oi, Paloma!');
});

test('todos os objetos também abrem pela lista, só com teclado', async ({ page }) => {
  await open(page, LAB);
  await waitScene(page, 'sites');
  const toggle = page.getByRole('button', { name: 'O que tem aqui' });
  for (const [name, title] of [['Computadores', 'Sites & Experiências Web'], ['Servidor', 'Sistemas & Produtos Digitais'], ['Telão', 'Eu sou a minha maior prova viva'], ['Quadro de planejamento', 'Direção Digital'], ['Mesa de reuniões', 'Recepção']]) {
    await toggle.focus();
    await page.keyboard.press('Enter');
    await page.locator('#lista-objetos').getByRole('button', { name }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: title })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(toggle).toBeFocused();
  }
});

test('sem WebGL o visitante recebe o conteúdo em HTML', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type.startsWith('webgl') ? null : (original as (...args: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof original;
  });
  await open(page, LAB);
  await expect(page.getByText('Seu navegador não conseguiu abrir a versão 3D.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Agentes de IA' })).toBeVisible();
});

test('com movimento reduzido, entra sem animação e o NPC fica parado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const start = await position(page, 'npc-plazaVisitor');
  await page.waitForTimeout(2500);
  expect(await position(page, 'npc-plazaVisitor')).toEqual(start);
  const building = await locate(page, 'predio-sites');
  await page.mouse.click(building.x, building.y);
  await waitScene(page, 'sites');
});

test('entrar e sair repetidamente não acumula memória gráfica', async ({ page }) => {
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const samples: { geometries: number; textures: number }[] = [];
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => { document.querySelector<HTMLAnchorElement>('#estabelecimentos a[href$="sites-e-sistemas"]')!.click(); });
    await waitScene(page, 'sites');
    await page.evaluate(() => { [...document.querySelectorAll('a')].find((a) => a.textContent?.includes('Voltar à praça'))!.click(); });
    await waitScene(page, 'city');
    await page.waitForTimeout(500);
    samples.push(await page.evaluate(() => window.__universe!.stats()));
  }
  expect(samples[2].geometries).toBeLessThanOrEqual(samples[0].geometries + 1);
  expect(samples[2].textures).toBeLessThanOrEqual(samples[0].textures + 1);
});

test('cada endereço tem URL, título, canonical e conteúdo no HTML do servidor', async ({ request }) => {
  for (const { slug, name } of establishments) {
    const response = await request.get(`${CITY}/${slug}`);
    expect(response.status(), slug).toBe(200);
    const html = await response.text();
    // A página da Paloma tem título próprio, definido no guia editorial.
    const title = slug === 'quem-e-a-paloma' ? 'Quem é Paloma Albieri | Estratégia, criatividade e tecnologia' : `${name} | Universo Paloma`;
    expect(html.includes(`<title>${title}</title>`), slug).toBe(true);
    expect(html.includes(`rel="canonical" href="https://palomaalbieri.com${CITY}/${slug}"`), slug).toBe(true);
    expect((html.match(/<h1/g) ?? []).length, slug).toBe(1);
  }
  expect((await request.get(`${CITY}/mae-de-pet`)).url()).toMatch(/kukki-paper$/);
  const store = await (await request.get(`${CITY}/inzaggi-store`)).text();
  expect(store.includes('¥12.780')).toBe(true);
  expect((await request.get(`${CITY}/nao-existe`)).status()).toBe(404);
  expect((await request.get('/jp/universo')).url()).toMatch(/\/jp$/);
});

test('recepção: clicar no pavilhão, responder e chegar ao formulário preenchido', async ({ page }) => {
  await open(page, `${CITY}?debug=1`);
  await waitScene(page, 'city');
  const desk = await locate(page, 'recepcao');
  await page.mouse.click(desk.x, desk.y);
  const panel = page.getByRole('dialog', { name: 'Recepção' });
  await expect(panel.getByText('Caminho sugerido')).toBeHidden();
  await panel.getByLabel('Minha operação perde tempo com tarefas repetidas.').check();
  await panel.getByLabel('Não, ainda preciso entender melhor.').check();
  await expect(panel).toContainText('O diagnóstico é uma etapa paga');
  await expect(panel.getByRole('link', { name: 'Ver serviço completo' })).toHaveAttribute('href', '/pt/servicos/automacao-ia-processos');
  await panel.getByRole('link', { name: 'Começar pela triagem' }).click();
  await expect(page).toHaveURL(/recepcao\?necessidade=automacao&escopo=incerto#formulario$/);
  await expect(page.locator('textarea[name="message"]')).toHaveValue(/Minha operação perde tempo/);
  await expect(page.locator('input[name="track"]')).toHaveValue('estrutura');
});

test('recepção: mudar a resposta atualiza a mensagem, mas não apaga o que foi digitado; o envio usa o formulário atual', async ({ page }) => {
  let sent = '';
  // Intercepta: nenhum envio real sai do teste.
  await page.route('**/__forms.html', (route) => { sent = route.request().postData() ?? ''; return route.fulfill({ status: 200, body: 'ok' }); });
  await open(page, `${CITY}/recepcao?necessidade=web&escopo=claro`);
  const message = page.locator('textarea[name="message"]');
  await expect(message).toHaveValue(/presença digital/);
  await page.getByLabel('Meu processo precisa de uma solução própria.').check();
  await expect(message).toHaveValue(/solução própria/);
  await message.fill('Texto escrito por mim');
  await page.getByLabel('Preciso decidir o que melhorar a cada etapa.').check();
  await expect(message).toHaveValue('Texto escrito por mim');
  await page.getByLabel('Seu nome').fill('Pessoa de Teste');
  await page.getByLabel('E-mail', { exact: true }).fill('teste@example.com');
  await page.getByLabel('Autorizo o uso das informações').check();
  await page.getByRole('button', { name: 'Enviar triagem gratuita' }).click();
  await expect(page.getByText('Triagem enviada.', { exact: true })).toBeVisible();
  const fields = new URLSearchParams(sent);
  expect(fields.get('form-name')).toBe('contact');
  expect(fields.get('message')).toBe('Texto escrito por mim');
  expect(fields.get('source_path')).toBe('/pt/universo/recepcao');
  expect(fields.get('track')).toBe('home');
});

test('páginas de serviço e recepção existem em HTML nos dois idiomas, fora dos buscadores até a validação', async ({ request }) => {
  const pages = ['servicos/automacao-ia-processos', 'servicos/sistemas-produtos-digitais', 'servicos/direcao-digital', 'universo/recepcao'];
  for (const lang of ['pt', 'jp']) {
    for (const path of pages) {
      const response = await request.get(`/${lang}/${path}`);
      expect(response.status(), `${lang}/${path}`).toBe(200);
      const html = await response.text();
      expect((html.match(/<h1/g) ?? []).length, `${lang}/${path}`).toBe(1);
      expect(html.includes(`rel="canonical" href="https://palomaalbieri.com/${lang}/${path}"`), `${lang}/${path}`).toBe(true);
      expect(html.includes('hrefLang="ja-JP"'), `${lang}/${path}`).toBe(true);
      expect(html, `${lang}/${path}`).toContain('noindex');
    }
  }
  expect((await request.get('/pt/servicos/nao-existe')).status()).toBe(404);
  const web = await (await request.get('/pt/servicos/sites-experiencias-web')).text();
  expect(web.includes('noindex')).toBe(false);
});

test('URLs do site oficial continuam no ar e as antigas redirecionam', async ({ request }) => {
  for (const lang of ['pt', 'jp']) {
    for (const path of ['', '/privacidade', '/servicos', '/servicos/sites-experiencias-web', '/presenca', '/estrutura', '/triagem', '/diagnostico', '/portfolio', '/portfolio/paloma-albieri']) {
      expect((await request.get(`/${lang}${path}`)).status(), `${lang}${path}`).toBe(200);
    }
  }
  const moved = { '/sobre': '/pt#sobre', '/contato': '/pt#contato', '/trabalho': '/pt', '/jp/sobre': '/jp#sobre', '/pt/pacotes': '/pt/diagnostico' };
  for (const [from, to] of Object.entries(moved)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers().location, from).toBe(to);
  }
});
