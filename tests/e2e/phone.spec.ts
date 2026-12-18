import { expect, test } from '@playwright/test';

// A vertical phone (docs/specs/design/homepage.md): the homepage must be usable for navigating,
// and slides stay landscape, with a hint to turn the phone.
test.describe('phone in portrait', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('the homepage does not scroll sideways', async ({ page }) => {
    await page.goto('/#/');
    await expect(page.locator('.home')).toBeVisible();

    const widths = await page.evaluate(() => ({
      page: document.documentElement.scrollWidth,
      window: window.innerWidth,
    }));

    expect(widths.page).toBeLessThanOrEqual(widths.window);
  });

  test('the left panel sits above the path, across the width', async ({ page }) => {
    await page.goto('/#/');

    const panel = await page.locator('.home-panel').boundingBox();
    const path = await page.locator('.home-path').boundingBox();

    expect(panel!.width).toBeGreaterThanOrEqual(390 - 1);
    expect(panel!.y + panel!.height).toBeLessThanOrEqual(path!.y + 0.5);
  });

  test('the tabs, the groups and the theme button are all inside the window', async ({ page }) => {
    await page.goto('/#/');

    for (const selector of ['.home-topbar', '.home-tab', '.home-group', '.home-theme-button']) {
      const box = await page.locator(selector).first().boundingBox();
      expect(box!.x, selector).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width, selector).toBeLessThanOrEqual(390 + 0.5);
    }
  });

  test('a deck can be reached and opened from the homepage by touch', async ({ page }) => {
    await page.goto('/#/');

    await page.getByRole('link', { name: /Tipos de dados/ }).tap();

    await expect(page).toHaveURL(/types$/);
    await expect(page.locator('.slide-frame')).toBeVisible();
  });

  test('a slide shows the hint to turn the phone', async ({ page }) => {
    await page.goto('/#/python/basic/variables/types/3');

    await expect(page.locator('.rotate-hint')).toBeVisible();
  });
});

test.describe('where the hint must not show', () => {
  test('a phone in landscape', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 844, height: 390 } });
    const page = await context.newPage();

    await page.goto('http://localhost:5198/#/python/basic/variables/types/3');
    await expect(page.locator('.slide-frame')).toBeVisible();

    await expect(page.locator('.rotate-hint')).toBeHidden();
    await context.close();
  });

  test('a desktop window', async ({ page }) => {
    await page.goto('/#/python/basic/variables/types/3');
    await expect(page.locator('.slide-frame')).toBeVisible();

    await expect(page.locator('.rotate-hint')).toBeHidden();
  });
});
