import { Page, Locator } from '@playwright/test';

export type ProductsLocators = {
  anyProductCard: Locator;
};

export type ProductsAfterSearchLocators = {
  firstResultLink: Locator;
  searchCompletedContainer: Locator;
  searchTermLabel: Locator;
}

export const productsLocators = (page: Page): ProductsLocators => ({
  anyProductCard: page.locator('app-product-card, .card, [data-testid="product-card"]').first(),
});

export const productsAfterSearchLocators = (page: Page): ProductsAfterSearchLocators => ({
  searchCompletedContainer: page.locator('[data-test="search_completed"]'),
  // firstResultLink: page.getByRole('link').first(),
  firstResultLink: page.locator('[data-test="search_completed"]').locator('[data-test="product-name"]').first(),
  searchTermLabel: page.locator('[data-test="search-term"]'),
});
