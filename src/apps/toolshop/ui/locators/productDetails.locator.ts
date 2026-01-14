import { Page, Locator } from '@playwright/test';

export type ProductDetailsLocators = {
    firstResultLink: Locator;
    productNameLabel: Locator;
    productImage: Locator;
    increaseQuantityButton: Locator;
    decreaseQuantityButton: Locator;
    addToCartButton: Locator;
    successfulMessage: Locator;
};

export const productDetailsLocators = (page: Page): ProductDetailsLocators => ({

    firstResultLink: page.getByRole('link').first(),
    productNameLabel: page.locator('//h1[@data-test="product-name"]'),
    productImage: page.locator('.card-img-wrapper').first().locator('img').first(),
    increaseQuantityButton: page.locator('[data-test="increase-quantity"]'),
    decreaseQuantityButton: page.locator('[data-test="decrease-quantity"]'),
    addToCartButton: page.locator('[data-test="add-to-cart"]'),
    successfulMessage: page.locator('div').filter({ hasText: 'Product added to shopping' }),
});
