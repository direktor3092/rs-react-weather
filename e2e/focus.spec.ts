import { expect, test } from '@playwright/test';
import { mockBackpack, PRODUCTS_ROUTE } from './fixtures';

test.describe('CartFlyout focus', () => {
  test('traps focus inside and returns on Escape', async ({ page }) => {
    await page.route(PRODUCTS_ROUTE, (route) => route.fulfill({ json: [mockBackpack] }));
    await page.goto('/products');
    await page.getByRole('button', { name: /add fjallraven backpack to cart/iu }).click();

    const cartBtn = page.getByRole('button', { name: /cart \(1\)/iu });
    await cartBtn.click();

    await expect(page.getByRole('button', { name: /^close$/iu })).toBeFocused();

    for (let i = 0; i < 5; i += 1) {
      await page.keyboard.press('Tab');
    }
    const focusInside = await page.evaluate(() => {
      const el = document.activeElement;
      return el ? Boolean(el.closest('[aria-label="Shopping cart"]')) : false;
    });
    expect(focusInside).toBe(true);

    await page.keyboard.press('Escape');
    await expect(cartBtn).toBeFocused();
  });
});
