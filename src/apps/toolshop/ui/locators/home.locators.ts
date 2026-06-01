import { Page, Locator } from '@playwright/test';

export type HomeLocators = {
  // Navigation
  logoLink: Locator;
  homeLink: Locator;
  categoriesButton: Locator;
  contactLink: Locator;
  signInLink: Locator;
  languageButton: Locator;

  // Sort
  sortCombobox: Locator;

  // Price Range
  priceSliderMin: Locator;
  priceSliderMax: Locator;

  // Search
  searchInput: Locator;
  searchButton: Locator;
  clearSearchButton: Locator;

  // Filters
  ecoFriendlyCheckbox: Locator;

  // Categories
  handToolsCheckbox: Locator;
  hammerCheckbox: Locator;
  handSawCheckbox: Locator;
  wrenchCheckbox: Locator;
  screwdriverCheckbox: Locator;
  pliersCheckbox: Locator;
  chiselsCheckbox: Locator;
  measuresCheckbox: Locator;

  // Power Tools
  powerToolsCheckbox: Locator;
  grinderCheckbox: Locator;
  sanderCheckbox: Locator;
  sawCheckbox: Locator;
  drillCheckbox: Locator;

  // Other
  otherCheckbox: Locator;
  toolBeltsCheckbox: Locator;
  storageSolutionsCheckbox: Locator;
  workbenchCheckbox: Locator;
  safetyGearCheckbox: Locator;
  fastenersCheckbox: Locator;

  // Brands
  forgeFlexCheckbox: Locator;
  mightyCraftCheckbox: Locator;

  // Products
  getProductLink: (name: string) => Locator;

  // Pagination
  previousButton: Locator;
  nextButton: Locator;
  pageButton: (pageNum: number) => Locator;

  // Other
  openChatButton: Locator;
  searchResultContainer: Locator;
};

export const homeLocators = (page: Page): HomeLocators => ({
  // Navigation
  logoLink: page.getByRole('link', { name: 'Practice Software Testing - Toolshop' }),
  homeLink: page.getByRole('link', { name: 'Home' }),
  categoriesButton: page.getByRole('button', { name: 'Categories' }),
  contactLink: page.getByRole('link', { name: 'Contact' }),
  signInLink: page.getByRole('link', { name: /sign in/i }),
  languageButton: page.getByRole('button').filter({ hasText: 'EN' }),

  // Sort
  sortCombobox: page.getByRole('combobox', { name: 'sort' }),

  // Price Range
  priceSliderMin: page.getByRole('slider').first(),
  priceSliderMax: page.getByRole('slider').nth(1),

  // Search
  searchInput: page.getByRole('textbox', { name: /search/i }),
  searchButton: page.getByRole('button', { name: /search/i }),
  clearSearchButton: page.getByRole('button', { name: 'X' }),

  // Filters
  ecoFriendlyCheckbox: page.getByRole('checkbox', { name: 'Show only eco-friendly products' }),

  // Categories
  handToolsCheckbox: page.getByRole('checkbox', { name: 'Hand Tools' }),
  hammerCheckbox: page.getByRole('checkbox', { name: 'Hammer' }),
  handSawCheckbox: page.getByRole('checkbox', { name: 'Hand Saw' }),
  wrenchCheckbox: page.getByRole('checkbox', { name: 'Wrench' }),
  screwdriverCheckbox: page.getByRole('checkbox', { name: 'Screwdriver' }),
  pliersCheckbox: page.getByRole('checkbox', { name: 'Pliers' }),
  chiselsCheckbox: page.getByRole('checkbox', { name: 'Chisels' }),
  measuresCheckbox: page.getByRole('checkbox', { name: 'Measures' }),

  // Power Tools
  powerToolsCheckbox: page.getByRole('checkbox', { name: 'Power Tools' }),
  grinderCheckbox: page.getByRole('checkbox', { name: 'Grinder' }),
  sanderCheckbox: page.getByRole('checkbox', { name: 'Sander' }),
  sawCheckbox: page.getByRole('checkbox', { name: 'Saw' }),
  drillCheckbox: page.getByRole('checkbox', { name: 'Drill' }),

  // Other
  otherCheckbox: page.getByRole('checkbox', { name: 'Other' }),
  toolBeltsCheckbox: page.getByRole('checkbox', { name: 'Tool Belts' }),
  storageSolutionsCheckbox: page.getByRole('checkbox', { name: 'Storage Solutions' }),
  workbenchCheckbox: page.getByRole('checkbox', { name: 'Workbench' }),
  safetyGearCheckbox: page.getByRole('checkbox', { name: 'Safety Gear' }),
  fastenersCheckbox: page.getByRole('checkbox', { name: 'Fasteners' }),

  // Brands
  forgeFlexCheckbox: page.getByRole('checkbox', { name: 'ForgeFlex Tools' }),
  mightyCraftCheckbox: page.getByRole('checkbox', { name: 'MightyCraft Hardware' }),

  // Products
  getProductLink: (name: string) => page.getByRole('link', { name: new RegExp(`^${name}`) }),

  // Pagination
  previousButton: page.getByRole('button', { name: 'Previous' }),
  nextButton: page.getByRole('button', { name: 'Next' }),
  pageButton: (pageNum: number) => page.getByRole('button', { name: pageNum.toString() }),

  // Other
  openChatButton: page.getByRole('button', { name: 'Open chat' }),
  searchResultContainer: page.locator('[data-test="search_completed"]'),
});

// User Actions
export class HomePageActions {
  private page: Page;
  private locators: HomeLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = homeLocators(page);
  }

  // Navigation
  async clickLogo() {
    await this.locators.logoLink.click();
  }

  async clickHome() {
    await this.locators.homeLink.click();
  }

  async clickCategories() {
    await this.locators.categoriesButton.click();
  }

  async clickContact() {
    await this.locators.contactLink.click();
  }

  async clickSignIn() {
    await this.locators.signInLink.click();
  }

  async changeLanguage() {
    await this.locators.languageButton.click();
  }

  // Sort
  async selectSort(option: string) {
    await this.locators.sortCombobox.selectOption(option);
  }

  // Price Range
  async setPriceRange(min: number, max: number) {
    // Note: ngx-slider may require specific handling, this is a placeholder
    await this.locators.priceSliderMin.fill(min.toString());
    await this.locators.priceSliderMax.fill(max.toString());
  }

  // Search
  async search(query: string) {
    await this.locators.searchInput.fill(query);
    await this.locators.searchButton.click();
  }

  async clearSearch() {
    await this.locators.clearSearchButton.click();
  }

  // Filters
  async toggleEcoFriendly() {
    await this.locators.ecoFriendlyCheckbox.check();
  }

  async selectCategory(category: string) {
    await this.page.getByRole('checkbox', { name: category }).check();
  }

  async selectBrand(brand: string) {
    await this.page.getByRole('checkbox', { name: brand }).check();
  }

  // Products
  async clickProduct(name: string) {
    await this.locators.getProductLink(name).click();
  }

  // Pagination
  async goToNextPage() {
    await this.locators.nextButton.click();
  }

  async goToPreviousPage() {
    if (await this.locators.previousButton.isEnabled()) {
      await this.locators.previousButton.click();
    }
  }

  async goToPage(pageNum: number) {
    await this.locators.pageButton(pageNum).click();
  }

  // Other
  async openChat() {
    await this.locators.openChatButton.click();
  }
}
