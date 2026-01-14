import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { productsAfterSearchLocators, productsLocators } from '../locators/products.locators';

export class ProductsPage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = productsLocators(page);
  }

}

export class ProductsSearchPage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = productsAfterSearchLocators(page);
  }

  async openFirstResult(): Promise<void> {
    await expect(this.L.searchCompletedContainer).toBeVisible();
    await expect(this.L.searchTermLabel).toBeVisible();
    await this.L.firstResultLink.click();

  } 
  async expectSomeResults(searchTerm: string): Promise<void> {
    expect(await this.L.searchTermLabel.textContent()).toContain(searchTerm);
  }
}
