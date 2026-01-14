import { test, expect } from '@playwright/test';
import { HomePage } from '../../../src/apps/toolshop/ui/pages/homePage';
import { ProductsSearchPage } from '../../../src/apps/toolshop/ui/pages/productsPage';
import { ProductsDetailsPage } from '../../../src/apps/toolshop/ui/pages/productsDetailsPage';


test.describe('UI (sample) - Toolshop demo', () => {
  test('search for a product and open first result', async ({ page }) => {
    const home = new HomePage(page);
    const searchFor = 'hammer';
    await home.open();

    await home.searchFor(searchFor);

    const products = new ProductsSearchPage(page);
    await products.openFirstResult();

    const productDetails = new ProductsDetailsPage(page);
    await productDetails.expectResultDetails();

  });
});
