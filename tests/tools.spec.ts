import { expect, test } from '@playwright/test';

const origin = 'http://127.0.0.1:4322';

for (const width of [375, 1280]) {
  test(`Tools has three entries and wallet screenshots load at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin + '/docs/tools/wallets/');
    const tools = page.locator('.sidebar .top-level > li > details').filter({
      has: page.locator('summary .large', { hasText: /^Tools$/ }),
    });
    await expect(tools.locator('a')).toHaveText(['Faucet', 'Explorer', 'Wallets']);
    await expect(tools.locator('a[aria-current="page"]')).toHaveAttribute('href', '/docs/tools/wallets/');
    await expect(page.locator('main h1')).toHaveText('Wallets');
    const images = page.locator('.sl-markdown-content img');
    await expect(images).toHaveCount(1);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
      await expect(image).toHaveAttribute('alt', /.+/);
      const box = await image.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('wallets.png'), fullPage: true });
  });
}

test('wallet links point to the wallet releases and Markdown exports retain the Chrome screenshot', async ({ page, request }) => {
  await page.goto(origin + '/docs/tools/wallets/');
  await expect(page.locator('.sl-markdown-content p').getByRole('link', { name: 'Thruput Wallet', exact: true })).toHaveAttribute('href', 'https://github.com/thruputchain/thruput-wallet');
  await expect(page.locator('.sl-markdown-content p').getByRole('link', { name: 'Thruput Varial', exact: true })).toHaveAttribute('href', 'https://github.com/thruputchain/thruput-varial');
  await expect(page.locator('a[href="https://github.com/thruputchain/thruput-wallet/releases/latest"]')).toHaveCount(1);
  await expect(page.locator('a[href="https://github.com/thruputchain/thruput-varial/releases/latest"]')).toHaveCount(1);
  const legacy = await request.get(origin + '/docs/tools/wallet-extension/');
  expect(await legacy.text()).toContain('url=/docs/tools/wallets/');
  const markdown = await request.get(origin + '/markdown/pages/tools/wallets.md');
  expect(markdown.ok()).toBe(true);
  const content = await markdown.text();
  expect(content).not.toMatch(/wallet-create|wallet-devnet|thruput-wallet\.zip/);
  for (const name of ['wallet-install']) {
    expect(content).toContain(`../../assets/images/wallet/${name}.png`);
    const image = await request.get(`${origin}/markdown/assets/images/wallet/${name}.png`);
    expect(image.ok()).toBe(true);
    expect(image.headers()['content-type']).toBe('image/png');
  }
});
