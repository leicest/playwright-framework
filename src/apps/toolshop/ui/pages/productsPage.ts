import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { productsLocators } from '../locators/products.locators';

export class ProductsPage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = productsLocators(page);
  }

  async expectSomeResults(): Promise<void> {
    await expect(this.L.anyProductCard).toBeVisible();
  }

  async openFirstResult(): Promise<void> {
    await this.L.firstResultLink.click();
  }
}
