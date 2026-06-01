import { authTest, expect } from '../../../src/fixtures/authenticated';

authTest.describe('UI (sample) - Authenticated example using storageState', () => {
  authTest.skip('should start already logged in (if storageState is configured)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Sign out')).toBeVisible();
  });
});
