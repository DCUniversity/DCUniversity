import { expect, test } from '@playwright/test';

const theme = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.documentElement.getAttribute('data-theme'));

test.use({ colorScheme: 'light' });

test('the theme button switches the homepage, and the choice survives a reload', async ({ page }) => {
  await page.goto('/#/');
  expect(await theme(page)).toBe('light');

  await page.getByRole('button', { name: 'Mudar para o tema escuro' }).click();
  expect(await theme(page)).toBe('dark');

  await page.reload();
  expect(await theme(page)).toBe('dark');
});

test('the theme chosen on the homepage is kept on a slide, and can be switched back there', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Mudar para o tema escuro' }).click();

  await page.goto('/#/python/basic/variables/types/2');
  await page.mouse.move(700, 400);
  expect(await theme(page)).toBe('dark');

  await page.getByRole('button', { name: 'Mudar para o tema claro' }).click();
  expect(await theme(page)).toBe('light');
});

test('the exercises download follows the theme: the dark zip in dark, the light zip in light', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Mudar para o tema escuro' }).click();

  await page.goto('/#/python/basic/variables/types/999'); // opens the last slide
  await page.mouse.click(700, 400); // the end screen
  const link = page.getByRole('link', { name: 'Baixar exercícios' });
  await expect(link).toHaveAttribute('href', './exercises/python/basic/variables/types.escuro.zip');

  await page.mouse.move(700, 300);
  await page.getByRole('button', { name: 'Mudar para o tema claro' }).click();
  await expect(link).toHaveAttribute('href', './exercises/python/basic/variables/types.zip');
  await expect(link).toHaveAttribute('download', 'tipos-de-dados-exercicios.zip');
});

test('the computer setting is used when nothing was chosen', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();

  await page.goto('http://localhost:5198/#/');

  expect(await theme(page)).toBe('dark');
  await context.close();
});

test('the colors really change: the homepage background differs between themes', async ({ page }) => {
  await page.goto('/#/');
  const background = () => page.evaluate(() => getComputedStyle(document.querySelector('.home')!).backgroundColor);
  const light = await background();

  await page.getByRole('button', { name: 'Mudar para o tema escuro' }).click();

  expect(await background()).not.toBe(light);
});
