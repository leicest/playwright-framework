import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { homeLocators, HomePageActions } from '../locators/home.locators';

export class HomePage extends BasePage {
  private readonly L;
  private readonly actions: HomePageActions;

  constructor(page: Page) {
    super(page);
    this.L = homeLocators(page);
    this.actions = new HomePageActions(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
    await expect(this.page).toHaveURL(/practicesoftwaretesting\.com/i);
  }

  async searchFor(term: string): Promise<void> {
    await this.L.searchInput.fill(term);
    await this.L.searchButton.click();
    // await expect(this.L.searchResultContainer).toBeVisible();
  }

  async goToLogin(): Promise<void> {
    await this.L.signInLink.click();
  }

  // Additional actions using the actions class
  async clickLogo() {
    await this.actions.clickLogo();
  }

  async clickHome() {
    await this.actions.clickHome();
  }

  async clickCategories() {
    await this.actions.clickCategories();
  }

  async clickContact() {
    await this.actions.clickContact();
  }

  async clickSignIn() {
    await this.actions.clickSignIn();
  }

  async changeLanguage() {
    await this.actions.changeLanguage();
  }

  async selectSort(option: string) {
    await this.actions.selectSort(option);
  }

  async setPriceRange(min: number, max: number) {
    await this.actions.setPriceRange(min, max);
  }

  async clearSearch() {
    await this.actions.clearSearch();
  }

  async toggleEcoFriendly() {
    await this.actions.toggleEcoFriendly();
  }

  async selectCategory(category: string) {
    await this.actions.selectCategory(category);
  }

  async selectBrand(brand: string) {
    await this.actions.selectBrand(brand);
  }

  async clickProduct(name: string) {
    await this.actions.clickProduct(name);
  }

  async goToNextPage() {
    await this.actions.goToNextPage();
  }

  async goToPreviousPage() {
    await this.actions.goToPreviousPage();
  }

  async goToPage(pageNum: number) {
    await this.actions.goToPage(pageNum);
  }

  async openChat() {
    await this.actions.openChat();
  }
}
