import { Page, Locator } from '@playwright/test';

export type HomeLocators = {
  searchInput: Locator;
  searchButton: Locator;
  signInLink: Locator;
  searchRresultContainer: Locator;
};

export const homeLocators = (page: Page): HomeLocators => ({
  searchInput: page.getByRole('textbox', { name: /search/i }),
  searchButton: page.getByRole('button', { name: /search/i }),
  signInLink: page.getByRole('link', { name: /sign in/i }),
  searchRresultContainer: page.locator('[data-test="search_completed"]'),
});
