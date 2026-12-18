import { test, expect } from '@playwright/test';

test('app loads, redirects to catalog and shows navigation', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /characters/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /about/iu })).toBeVisible();
});
