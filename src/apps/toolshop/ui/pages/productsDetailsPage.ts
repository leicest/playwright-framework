import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { productDetailsLocators } from '../locators/productDetails.locator';

export class ProductsDetailsPage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = productDetailsLocators(page);
  }

  async expectResultDetails(): Promise<void> {
    await expect(this.L.productNameLabel).toBeVisible();
    await expect(this.L.productImage).toBeVisible();
  }

  async openFirstResult(): Promise<void> {
    await this.L.firstResultLink.click();
  }
}
