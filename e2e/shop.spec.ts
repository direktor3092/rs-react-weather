import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { mockBackpack, PRODUCTS_ROUTE } from './fixtures';

async function mockProducts(page: Page) {
  await page.route(PRODUCTS_ROUTE, (route) => route.fulfill({ json: [mockBackpack] }));
}

async function openFlyout(page: Page) {
  await mockProducts(page);
  await page.goto('/');
  await page.getByRole('button', { name: /add fjallraven backpack to cart/iu }).click();
  await page.getByRole('button', { name: /cart \(1\)/iu }).click();
  return page.getByRole('complementary', { name: 'Shopping cart' });
}
test.describe('Catalog', () => {
  test('loads products and shows cart count', async ({ page }) => {
    await mockProducts(page);
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /^products$/iu })).toBeVisible();
    await expect(page.getByText('Fjallraven Backpack')).toBeVisible();
    await expect(page.getByRole('button', { name: /cart \(0\)/iu })).toBeVisible();
  });

  test('adds product to cart', async ({ page }) => {
    await mockProducts(page);
    await page.goto('/');
    await page.getByRole('button', { name: /add fjallraven backpack to cart/iu }).click();

    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();
    await expect(page.getByText(/in cart: 1/iu)).toBeVisible();
  });

  test('adds same product twice and shows quantity 2', async ({ page }) => {
    await mockProducts(page);
    await page.goto('/');
    const add = page.getByRole('button', { name: /add fjallraven backpack to cart/iu });

    await add.click();
    await add.click();

    await expect(page.getByRole('button', { name: /cart \(2\)/iu })).toBeVisible();
    await expect(page.getByText(/in cart: 2/iu)).toBeVisible();
  });
});

test.describe('Catalog errors', () => {
  test('shows empty state when API returns []', async ({ page }) => {
    await page.route(PRODUCTS_ROUTE, (route) => route.fulfill({ json: [] }));
    await page.goto('/');

    await expect(page.getByText(/no products found/iu)).toBeVisible();
  });

  test('shows error state with retry on API 500', async ({ page }) => {
    await page.route(PRODUCTS_ROUTE, (route) => route.fulfill({ status: 500, json: {} }));
    await page.goto('/');

    await expect(page.getByRole('button', { name: /try again/iu })).toBeVisible();
  });
});

test.describe('CartFlyout open and close', () => {
  test('opens with product and shows total', async ({ page }) => {
    const flyout = await openFlyout(page);

    await expect(flyout).toBeVisible();
    await expect(flyout).toContainText('$109.95');
    await expect(flyout.getByRole('heading', { name: 'Cart' })).toBeVisible();
  });

  test('closes via Close button', async ({ page }) => {
    const flyout = await openFlyout(page);
    await flyout.getByRole('button', { name: /^close$/iu }).click();

    await expect(flyout).not.toBeVisible();
  });

  test('closes via Escape key', async ({ page }) => {
    const flyout = await openFlyout(page);
    await page.keyboard.press('Escape');

    await expect(flyout).not.toBeVisible();
  });
});

test.describe('CartFlyout backdrop', () => {
  test('closes via backdrop click', async ({ page }) => {
    const flyout = await openFlyout(page);
    await page.getByRole('button', { name: /close cart/iu }).click();

    await expect(flyout).not.toBeVisible();
  });
});

test.describe('CartFlyout quantity', () => {
  test('increases quantity and updates total', async ({ page }) => {
    const flyout = await openFlyout(page);
    await flyout
      .getByRole('button', { name: /increase quantity of fjallraven backpack/iu })
      .click();

    await expect(flyout).toContainText('$219.90');
    await expect(page.getByRole('button', { name: /cart \(2\)/iu })).toBeVisible();
  });

  test('decreases quantity to 0 removes item', async ({ page }) => {
    const flyout = await openFlyout(page);
    await flyout
      .getByRole('button', { name: /decrease quantity of fjallraven backpack/iu })
      .click();

    await expect(flyout.getByText(/your cart is empty/iu)).toBeVisible();
  });

  test('removes item via Remove button', async ({ page }) => {
    const flyout = await openFlyout(page);
    await flyout.getByRole('button', { name: /remove fjallraven backpack from cart/iu }).click();

    await expect(flyout.getByText(/your cart is empty/iu)).toBeVisible();
  });
});

test.describe('CartFlyout clear', () => {
  test('clears cart via Clear cart button', async ({ page }) => {
    const flyout = await openFlyout(page);
    await flyout.getByRole('button', { name: /clear cart/iu }).click();

    await expect(flyout.getByText(/your cart is empty/iu)).toBeVisible();
    await expect(page.getByRole('button', { name: /cart \(0\)/iu })).toBeVisible();
  });
});

test.describe('Cart persistence', () => {
  test('cart survives reload', async ({ page }) => {
    await mockProducts(page);
    await page.goto('/');
    await page.getByRole('button', { name: /add fjallraven backpack to cart/iu }).click();
    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();

    await page.reload();

    await expect(page.getByRole('button', { name: /cart \(1\)/iu })).toBeVisible();
    await expect(page.getByText(/in cart: 1/iu)).toBeVisible();
  });
});

test.describe('Theme', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
  });

  test('toggles theme and persists after reload', async ({ page }) => {
    await mockProducts(page);
    await page.goto('/');

    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');

    await page.getByRole('button', { name: /switch to dark theme/iu }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
