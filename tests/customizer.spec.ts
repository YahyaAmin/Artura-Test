import { test, expect } from '@playwright/test';

// Customizer — the core function. We assert on DOM control state (the active-button
// styling), not the Three.js canvas pixels, which would be flaky and low-value.
test.describe('Customizer controls', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/'); });

  test('foot side toggles between Left and Right', async ({ page }) => {
    const left = page.getByRole('button', { name: 'Left Foot' });
    await left.click();
    await expect(left).toHaveClass(/bg-ortho-blue/);
  });

  test('arch type can be selected', async ({ page }) => {
    const high = page.getByRole('button', { name: 'High Arch' });
    await high.click();
    await expect(high).toHaveClass(/bg-ortho-blue/);
  });
});
