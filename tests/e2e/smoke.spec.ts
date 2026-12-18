import { expect, test } from '@playwright/test';

test('the homepage opens in a real browser, with the first group and its decks', async ({ page }) => {
  await page.goto('/#/');

  await expect(page.locator('.home-name')).toHaveText('DCU');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Variáveis');
  await expect(page.locator('a.home-deck')).toHaveCount(2);
});
