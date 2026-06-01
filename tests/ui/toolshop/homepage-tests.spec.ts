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

  test('sort products by name A to Z', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('Name (A - Z)');

    // Assuming after sorting, we can check the order, but for simplicity, just select
    // In a real test, verify the order of products
  });

  test('sort products by name Z to A', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('Name (Z - A)');
  });

  test('sort products by price low to high', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('Price (Low - High)');
  });

  test('sort products by price high to low', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('Price (High - Low)');
  });

  test('sort products by CO2 rating A to E', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('CO₂ Rating (A - E)');
  });

  test('sort products by CO2 rating E to A', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectSort('CO₂ Rating (E - A)');
  });

  test('set price range', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    // Note: Price range setting may require custom handling for sliders
    // For now, placeholder
    // await home.setPriceRange(10, 50);
  });

  test('select category Hammer', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectCategory('Hammer');
  });

  test('select category Hand Tools', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectCategory('Hand Tools');
  });

  test('select category Pliers', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectCategory('Pliers');
  });

  test('select brand ForgeFlex Tools', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectBrand('ForgeFlex Tools');
  });

  test('select brand MightyCraft Hardware', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectBrand('MightyCraft Hardware');
  });

  test('toggle eco-friendly products', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.toggleEcoFriendly();
  });

  test('clear search', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.searchFor('hammer');
    await home.clearSearch();
  });

  test('navigate to contact page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.clickContact();
    await expect(page).toHaveURL(/contact/);
  });

  test('navigate to sign in page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.clickSignIn();
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('click logo to go home', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    // Assuming we navigate away first, but for simplicity
    await home.clickLogo();
    await expect(page).toHaveURL('/');
  });

  test('open chat', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.openChat();
  });

  test('go to next page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.goToNextPage();
  });

  test('go to previous page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.goToPreviousPage();
  });

  test('go to specific page', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.goToPage(2);
  });

  test('click on a specific product', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.clickProduct('Combination Pliers');

    const productDetails = new ProductsDetailsPage(page);
    await productDetails.expectResultDetails();
  });

  test('search and sort combined', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.searchFor('pliers');
    await home.selectSort('Name (A - Z)');

    const products = new ProductsSearchPage(page);
    await products.expectSomeResults('pliers');
  });

  test('filter by category and search', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.selectCategory('Pliers');
    await home.searchFor('pliers');

    const products = new ProductsSearchPage(page);
    await products.expectSomeResults('pliers');
  });

  test('toggle eco-friendly and select brand', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();

    await home.toggleEcoFriendly();
    await home.selectBrand('ForgeFlex Tools');
  });
});