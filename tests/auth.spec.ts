import { test, expect } from '@playwright/test';

// Auth gating — the boundary protecting user data. We verify the gate (signed-out
// users are funnelled into the auth modal), not a full real sign-in.
test.describe('Authentication gating (signed out)', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('clicking Save while signed out opens the auth modal', async ({ page }) => {
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Sign In' })).toBeVisible();
  });

  test('auth modal exposes both Login and Register tabs', async ({ page }) => {
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('tab', { name: 'Login' })).toBeVisible();
    await expect(dialog.getByRole('tab', { name: 'Register' })).toBeVisible();
  });
});
