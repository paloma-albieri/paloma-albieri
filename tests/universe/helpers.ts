import { expect, type Page } from '@playwright/test';

export async function open(page: Page, path: string) {
  await page.addInitScript(() => localStorage.setItem('paloma-analytics-consent-v1', 'denied'));
  await page.goto(path);
}

export async function waitScene(page: Page, scene: 'city' | 'quem' | 'social' | 'sites' | 'inzaggi' | 'pokercat' | 'ugc' | 'kukki') {
  await expect(page.locator(`[data-scene="${scene}"][data-ready="true"]`)).toBeVisible({ timeout: 45_000 });
}

/** Coordenada real na tela de um objeto da cena (depende de ?debug=1). */
export async function locate(page: Page, id: string) {
  const point = await page.evaluate((name) => window.__universe?.locate(name) ?? null, id);
  expect(point, `objeto ${id} na tela`).not.toBeNull();
  return point!;
}

export function position(page: Page, name: string) {
  return page.evaluate((id) => window.__universe?.position(id) ?? null, name);
}
