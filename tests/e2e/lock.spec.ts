import { expect, test } from '@playwright/test';

// The deck lock (docs/specs/site/interactions.md). Unlike the other browser tests, these start with
// nothing saved, so debug mode is off.
test.use({ storageState: { cookies: [], origins: [] } });

const names = '/#/python/basic/variables/names';

test('the second deck of a group is locked until the first one is done', async ({ page }) => {
  await page.goto('/#/');

  await expect(page.locator('.home-marker-locked')).toHaveCount(1);
  await expect(page.getByRole('link', { name: /Tipos de dados/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Nomes de variáveis/ })).toHaveCount(0);
});

test('the address of a locked deck shows the homepage', async ({ page }) => {
  await page.goto(`${names}/1`);

  await expect(page.locator('.home')).toBeVisible();
  await expect(page).toHaveURL(/#\/$/);
});

test('finishing the first deck opens the second one', async ({ page }) => {
  await page.goto('/#/python/basic/variables/types/999'); // opens the last slide, so the deck is done
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.keyboard.press('Escape');

  await expect(page.getByRole('link', { name: /Nomes de variáveis/ })).toBeVisible();
  await expect(page.locator('.home-marker-locked')).toHaveCount(0);
});

test('debug mode turns the lock off, and the choice is kept after a reload', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Configurações' }).click();
  await page.getByLabel('Modo debug').check();

  await expect(page.getByRole('link', { name: /Nomes de variáveis/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: /Nomes de variáveis/ })).toBeVisible();

  await page.goto(`${names}/1`);
  await expect(page.locator('.slide-frame')).toBeVisible();
});
