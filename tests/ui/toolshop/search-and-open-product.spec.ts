import { test, expect } from '@playwright/test';
import { HomePage } from '../../../src/apps/toolshop/ui/pages/homePage';
import { ProductsPage } from '../../../src/apps/toolshop/ui/pages/productsPage';

test.describe('UI (sample) - Toolshop demo', () => {
  test('search for a product and open first result', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.searchFor('hammer');

    const products = new ProductsPage(page);
    await products.expectSomeResults();
    await products.openFirstResult();

    await expect(page).toHaveURL(/product|#/i);
  });
});
