import { test, expect } from '@playwright/test';

// Smoke — "is the app alive?". Runs first; if these fail nothing else matters.
test.describe('Smoke', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('home page loads with the hero heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Design Your Perfect Fit' })).toBeVisible();
  });

  test('the customization panel renders with its core controls', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Design Your Orthotic' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Left Foot' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Right Foot' })).toBeVisible();
  });
});
