import { expect, test } from '@playwright/test';

// What jsdom cannot check: real sizes and positions.

test('the call stack stays above the footer on every step, even with 6 frames', async ({ page }) => {
  await page.goto('/#/python/basic/variables/types/17');
  const footer = page.locator('.slide-footer');
  let mostFrames = 0;

  for (let step = 0; step < 8; step++) {
    const frames = await page.locator('.stack-frame').count();
    mostFrames = Math.max(mostFrames, frames);
    if (frames > 0) {
      const stack = await page.locator('.stack').boundingBox();
      const footerBox = await footer.boundingBox();
      expect(stack!.y + stack!.height).toBeLessThanOrEqual(footerBox!.y + 0.5);
    }
    await page.mouse.click(700, 400);
    await page.waitForTimeout(450); // the 0.3 s transition of the shrinking
  }

  expect(mostFrames).toBeGreaterThanOrEqual(6);
});

test('the slide stage is 16:9 and sits inside the window', async ({ page }) => {
  await page.goto('/#/python/basic/variables/types/2');

  const stage = await page.locator('.slide-stage').boundingBox();

  expect(stage!.width / stage!.height).toBeCloseTo(16 / 9, 1);
  expect(stage!.x).toBeGreaterThanOrEqual(0);
  expect(stage!.x + stage!.width).toBeLessThanOrEqual(1440 + 0.5);
  expect(stage!.y + stage!.height).toBeLessThanOrEqual(810 + 0.5);
});

test('the variable boxes sit to the right of the code on a code slide', async ({ page }) => {
  await page.goto('/#/python/basic/variables/types/12');
  await page.mouse.click(700, 400); // the first step shows the first variables

  const code = await page.locator('.slide-code').first().boundingBox();
  const boxes = await page.locator('.slide-code-variables').first().boundingBox();

  expect(boxes!.x).toBeGreaterThanOrEqual(code!.x + code!.width);
});

test('the homepage has the sizes of the spec: top bar 58, panel 270, marker 74', async ({ page }) => {
  await page.goto('/#/');

  expect((await page.locator('.home-topbar').boundingBox())!.height).toBe(58);
  expect((await page.locator('.home-panel').boundingBox())!.width).toBe(270);
  const marker = await page.locator('.home-marker').first().boundingBox();
  expect([marker!.width, marker!.height]).toEqual([74, 74]);
});

test('the decks are in one centered column', async ({ page }) => {
  await page.goto('/#/');

  const markers = await page.locator('.home-marker').evaluateAll((all) =>
    all.map((e) => {
      const box = e.getBoundingClientRect();
      return box.x + box.width / 2;
    }),
  );

  expect(new Set(markers.map(Math.round)).size).toBe(1);
});
