import { Page, Locator } from '@playwright/test';

export type ProductsLocators = {
  firstResultLink: Locator;
  anyProductCard: Locator;
};

export const productsLocators = (page: Page): ProductsLocators => ({
  firstResultLink: page.getByRole('link').first(),
  anyProductCard: page.locator('app-product-card, .card, [data-testid="product-card"]').first()
});
