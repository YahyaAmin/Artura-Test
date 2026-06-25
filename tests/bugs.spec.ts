import { test, expect } from '@playwright/test';

/**
 * Defect suite — these tests intentionally FAIL (red) against the current build.
 *
 * Each test asserts the EXPECTED (correct) behaviour. The app doesn't deliver it,
 * so each fails, surfacing the defect as a visible red failure mapped to a report
 * in /docs. When a bug is fixed, its test turns green. Remove or move a test only
 * once its defect is resolved (or descoped by product).
 *
 * NOTE: with retries enabled these run twice and capture trace/video/screenshot
 * of the defect (e.g. the dead button doing nothing) — useful evidence for triage.
 */
test.describe('Defects (failing until fixed)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('[BUG-001] "Order Now" should initiate an ordering flow', async ({ page }) => {
    const order = page.getByRole('button', { name: 'Order Now' });
    await order.scrollIntoViewIfNeeded();
    const urlBefore = page.url();
    await order.click();

    // A working "Order Now" should do *something*: navigate, open a dialog,
    // or at minimum surface a toast. None of these occur, so this fails.
    const dialogVisible = await page
      .getByRole('dialog')
      .isVisible()
      .catch(() => false);
    expect(page.url() !== urlBefore || dialogVisible).toBeTruthy();
  });

  test('[BUG-002] "Start Your Design" CTA button should be interactive', async ({ page }) => {
    const cta = page.getByRole('button', { name: 'Start Your Design' });
    await cta.scrollIntoViewIfNeeded();
    await cta.click();
    await page.waitForTimeout(500);

    // A working CTA should bring the design section into view (or navigate).
    // The button has no handler, so the heading stays out of view → fails.
    await expect(page.getByRole('heading', { name: 'Design Your Orthotic' })).toBeInViewport();
  });
});
