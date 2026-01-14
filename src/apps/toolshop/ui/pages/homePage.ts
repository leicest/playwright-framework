import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { homeLocators } from '../locators/home.locators';

export class HomePage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = homeLocators(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await expect(this.page).toHaveURL(/practicesoftwaretesting\.com/i);
  }

  async searchFor(term: string): Promise<void> {
    await this.L.searchInput.fill(term);
    await this.L.searchButton.click();
    await expect(this.L.searchRresultContainer).toBeVisible();

  }

  async goToLogin(): Promise<void> {
    await this.L.signInLink.click();
  }
}
