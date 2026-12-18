import { expect, test } from '@playwright/test';

const types = '/#/python/basic/variables/types';

test('a deck opens from its marker on the homepage', async ({ page }) => {
  await page.goto('/#/');

  await page.getByRole('link', { name: /Tipos de dados/ }).click();

  await expect(page).toHaveURL(/#\/python\/basic\/variables\/types$/);
  await expect(page.locator('.slide-frame')).toBeVisible();
});

// Slide 3 of "Tipos de dados" is a section slide (no steps), so one move goes to the next slide.
test('a click moves forward and the arrow keys move forward and back', async ({ page }) => {
  await page.goto(`${types}/3`);
  await expect(page.locator('.slide-frame')).toBeVisible();

  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/types\/4$/);

  await page.keyboard.press('ArrowLeft');
  await expect(page).toHaveURL(/types\/3$/);

  await page.mouse.click(700, 400);
  await expect(page).toHaveURL(/types\/4$/);
});

test('Space on a focused bar button moves one slide, not two', async ({ page }) => {
  await page.goto(`${types}/3`);
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.mouse.move(700, 400); // the bar shows when the mouse moves

  await page.getByRole('button', { name: 'Próximo slide' }).focus();
  await page.keyboard.press('Space');

  await expect(page).toHaveURL(/types\/4$/);
  await page.waitForTimeout(300); // time for a second, wrong move to show up
  await expect(page).toHaveURL(/types\/4$/);
});

test('a click on the bar does not count as a click on the slide', async ({ page }) => {
  await page.goto(`${types}/3`);
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.mouse.move(700, 400);

  await page.getByRole('button', { name: 'Próximo slide' }).click();

  await expect(page).toHaveURL(/types\/4$/);
});

test('selecting code does not advance the slide, and the next click does', async ({ page }) => {
  await page.goto(`${types}/12`);
  const slide = page.locator('.slide');
  await expect(slide.locator('.slide-code').first()).toBeVisible();

  await page.evaluate(() => {
    const code = document.querySelector('.slide-code')!;
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
  });
  const before = await slide.innerHTML();

  await page.mouse.click(700, 760); // mouse down and up with text selected
  expect(await slide.innerHTML()).toBe(before);
  // the click that only came to clear the selection really clears it (a browser does not do it
  // by itself on text that cannot be selected); without that no later click could go forward
  expect(await page.evaluate(() => window.getSelection()!.toString())).toBe('');

  await page.mouse.click(700, 760);
  await expect(async () => expect(await slide.innerHTML()).not.toBe(before)).toPass();
});

test('only code can be selected, not the other text', async ({ page }) => {
  await page.goto(`${types}/12`);

  const userSelect = await page.evaluate(() => ({
    title: getComputedStyle(document.querySelector('.slide-title')!).userSelect,
    code: getComputedStyle(document.querySelector('.slide-code')!).userSelect,
  }));

  expect(userSelect.title).toBe('none');
  expect(userSelect.code).not.toBe('none');
});

test('an unknown address shows the not found page, with a link to the homepage', async ({ page }) => {
  await page.goto('/#/python/basic/variables/nothing');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');

  await page.getByRole('link', { name: 'Voltar ao início' }).click();

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Variáveis');
});

test('Esc and the home button lead to the homepage', async ({ page }) => {
  await page.goto(`${types}/3`);
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.home')).toBeVisible();

  await page.goto(`${types}/3`);
  await expect(page.locator('.slide-frame')).toBeVisible();
  await page.mouse.move(700, 400);
  await page.getByRole('button', { name: 'Voltar ao início' }).click();
  await expect(page.locator('.home')).toBeVisible();
});
