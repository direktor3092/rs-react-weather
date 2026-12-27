import { expect, test } from '@playwright/test';
import { mockBackpack, PRODUCTS_ROUTE } from './fixtures';

test.describe('Navigation with cart', () => {
  test('cart persists across navigation between pages', async ({ page }) => {
    await page.route(PRODUCTS_ROUTE, (route) => route.fulfill({ json: [mockBackpack] }));
    await page.goto('/products');

    await page.getByRole('button', { name: /add fjallraven backpack to cart/iu }).click();
    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();

    await page.getByRole('link', { name: /^about$/iu }).click();
    await expect(page.getByRole('heading', { name: /^about$/iu })).toBeVisible();
    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();

    await page.getByRole('link', { name: /^products$/iu }).click();
    await expect(page.getByRole('heading', { name: /^products$/iu })).toBeVisible();
    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();
    await expect(page.getByText(/in cart: 1/iu)).toBeVisible();
  });
});
