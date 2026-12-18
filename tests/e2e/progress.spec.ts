import { expect, test } from '@playwright/test';

const names = '/#/python/basic/variables/names';

test('stopping on slide 2 and coming back from the homepage resumes on slide 2', async ({ page }) => {
  await page.goto(`${names}/2`);
  await expect(page.locator('.slide-frame')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.locator('.home')).toBeVisible();
  await page.getByRole('link', { name: /Nomes de variáveis/ }).click();

  await expect(page).toHaveURL(/names\/2$/);
});

test('the saved slide survives a reload of the page', async ({ page }) => {
  await page.goto(`${names}/2`);
  await page.goto('/#/python/basic/variables/names'); // no slide number
  await page.reload();

  await expect(page).toHaveURL(/names\/2$/);
});

test('a deck with progress raises the percentages; a finished deck gets a check mark', async ({ page }) => {
  await page.goto('/#/');
  await expect(page.locator('.home-group-current .home-percent')).toHaveText('0%');

  await page.goto(`${names}/999`); // opens the last slide, so the deck is done
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.keyboard.press('Escape');

  const marker = page.locator('a.home-deck', { hasText: 'Nomes de variáveis' }).locator('.home-marker');
  await expect(marker).toHaveClass(/home-marker-done/);
  await expect(page.locator('.home-group-current .home-percent')).not.toHaveText('0%');

  await page.reload();
  await expect(marker).toHaveClass(/home-marker-done/);
});

test('the first deck not done gets the outline, and moves on when it is done', async ({ page }) => {
  await page.goto('/#/');
  const first = page.locator('.home-marker').first();
  await expect(first).toHaveClass(/home-marker-current/);

  await page.goto('/#/python/basic/variables/types/999');
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.keyboard.press('Escape');

  await expect(first).toHaveClass(/home-marker-done/);
  await expect(page.locator('.home-marker').nth(1)).toHaveClass(/home-marker-current/);
});

test('the homepage remembers the group that was chosen', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: /Variáveis/ }).click();
  await page.reload();

  await expect(page.locator('.home-group-current')).toContainText('Variáveis');
});
