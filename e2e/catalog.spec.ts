import { expect, test } from '@playwright/test';
import { DETAIL_ROUTE, LIST_ROUTE, makeListPayload, mockMorty, mockRick } from './fixtures';

test.describe('Catalog pagination', () => {
  test('paginates the list and keeps URL in sync', async ({ page }) => {
    await page.route(LIST_ROUTE, async (route) => {
      const url = new URL(route.request().url());
      const pageNum = url.searchParams.get('page');
      const results = pageNum === '2' ? [mockMorty] : [mockRick];
      await route.fulfill({ json: makeListPayload(results, 3) });
    });

    await page.goto('/characters?page=1');
    await expect(page.getByText('Rick Sanchez')).toBeVisible();

    await page.getByRole('button', { name: /next/iu }).click();
    await expect(page).toHaveURL(/page=2/u);
    await expect(page.getByText('Morty Smith')).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/page=1/u);
    await expect(page.getByText('Rick Sanchez')).toBeVisible();
  });
});

test.describe('Catalog detail', () => {
  test('opens detail via Outlet, preserves query, closes back', async ({ page }) => {
    await page.route(LIST_ROUTE, (route) =>
      route.fulfill({ json: makeListPayload([mockRick], 3) }),
    );
    await page.route(DETAIL_ROUTE, (route) => route.fulfill({ json: mockRick }));

    await page.goto('/characters?page=1&search=rick');
    await expect(page.getByText('Rick Sanchez')).toBeVisible();

    await page.getByRole('link', { name: /view details for rick sanchez/iu }).click();
    await expect(page).toHaveURL(/\/characters\/1\?/u);

    const detail = page.getByRole('complementary', { name: 'Character details' });
    await expect(detail.getByText('Citadel of Ricks')).toBeVisible();

    await page.getByRole('button', { name: /close/iu }).click();
    await expect(page).toHaveURL(/\/characters\?/u);
    await expect(page).toHaveURL(/page=1/u);
    await expect(page).toHaveURL(/search=rick/u);
    await expect(detail).not.toBeVisible();
  });
});

test.describe('Catalog search', () => {
  test('search updates URL and resets page to 1', async ({ page }) => {
    await page.route(LIST_ROUTE, async (route) => {
      const url = new URL(route.request().url());
      const name = url.searchParams.get('name');
      const results = name === 'morty' ? [mockMorty] : [mockRick];
      const pages = name === 'morty' ? 1 : 3;
      await route.fulfill({ json: makeListPayload(results, pages) });
    });

    await page.goto('/characters?page=2');
    await expect(page.getByText('Rick Sanchez')).toBeVisible();

    await page.getByLabel(/search characters/iu).fill('morty');
    await page.getByRole('button', { name: /search/iu }).click();

    await expect(page).toHaveURL(/page=1/u);
    await expect(page).toHaveURL(/search=morty/u);
    await expect(page.getByText('Morty Smith')).toBeVisible();
  });
});

test.describe('Catalog routing', () => {
  test('shows 404 for unknown route and links back', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');

    await expect(page.getByRole('heading', { name: /404/iu })).toBeVisible();
    await page.getByRole('link', { name: /каталог|back/iu }).click();
    await expect(page).toHaveURL(/\/characters\?page=1/u);
  });

  test('home redirects to catalog with navigation', async ({ page }) => {
    await page.route(LIST_ROUTE, (route) =>
      route.fulfill({ json: makeListPayload([mockRick], 1) }),
    );

    await page.goto('/');
    await expect(page).toHaveURL(/\/characters\?page=1$/u);
    await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
  });
});
