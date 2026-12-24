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
  // A câmera pode estar em movimento (chegada à casa, passeio pelos cômodos): espera ela parar.
  const read = () => page.evaluate((name) => window.__universe?.locate(name) ?? null, id);
  let point = await read();
  for (let i = 0; i < 40 && point; i++) {
    await page.waitForTimeout(80);
    const again = await read();
    if (again && Math.hypot(again.x - point.x, again.y - point.y) < 0.5) { point = again; break; }
    point = again;
  }
  expect(point, `objeto ${id} na tela`).not.toBeNull();
  return point!;
}

export function position(page: Page, name: string) {
  return page.evaluate((id) => window.__universe?.position(id) ?? null, name);
}

/** Casa da Paloma: o clique mostra o balão; o pop-up abre no "Saiba mais". */
export async function more(page: Page) {
  // O balão acompanha a câmera (pode deslizar frações de pixel): espera ele existir e clica sem exigir parada total.
  const button = page.locator('button', { hasText: 'Saiba mais' });
  await expect(button).toBeVisible();
  await button.click({ force: true });
  await expect(page.locator('dialog[open]')).toHaveCount(1);
}
