import { Page, Locator } from '@playwright/test';

export type LoginLocators = {
  email: Locator;
  password: Locator;
  signInButton: Locator;
};

export const loginLocators = (page: Page): LoginLocators => ({
  email: page.getByRole('textbox', { name: /email/i }),
  password: page.getByRole('textbox', { name: /password/i }),
  signInButton: page.getByRole('button', { name: /sign in/i })
});
