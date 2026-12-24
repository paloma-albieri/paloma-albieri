import { expect, test } from '@playwright/test';
import { locate, open, waitScene } from './helpers';

test('no celular: tocar no prédio entra, tocar no objeto abre o painel', async ({ page }) => {
  await open(page, '/pt/universo?debug=1');
  await waitScene(page, 'city');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const building = await locate(page, 'predio-sites');
  await page.touchscreen.tap(building.x, building.y);
  await waitScene(page, 'sites');
  const server = await locate(page, 'servidor');
  await page.touchscreen.tap(server.x, server.y);
  await expect(page.getByRole('dialog', { name: 'Sistemas & Produtos Digitais' })).toBeVisible();
});

test('no celular: a barra fora do canvas leva ao texto', async ({ page }) => {
  await open(page, '/pt/universo/sites-e-sistemas');
  await waitScene(page, 'sites');
  await page.getByRole('link', { name: 'Ler em texto' }).tap();
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
});
