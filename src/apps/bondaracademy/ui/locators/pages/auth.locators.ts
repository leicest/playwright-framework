import { Page, Locator } from '@playwright/test';

export type AuthLocators = {
  // Login
  loginEmailInput: Locator;
  loginPasswordInput: Locator;
  loginSubmitButton: Locator;
  loginRememberCheckbox: Locator;
  loginErrorMessage: Locator;

  // Register
  registerEmailInput: Locator;
  registerPasswordInput: Locator;
  registerConfirmPasswordInput: Locator;
  registerSubmitButton: Locator;
  registerErrorMessage: Locator;
  registerSuccessMessage: Locator;

  // Request Password
  requestPasswordEmailInput: Locator;
  requestPasswordSubmitButton: Locator;
  requestPasswordMessage: Locator;

  // Reset Password
  resetPasswordNewPasswordInput: Locator;
  resetPasswordConfirmPasswordInput: Locator;
  resetPasswordSubmitButton: Locator;
  resetPasswordMessage: Locator;
};

export const authLocators = (page: Page): AuthLocators => ({
  // Login
  loginEmailInput: page.getByRole('textbox', { name: /email|username/i }).first(),
  loginPasswordInput: page.getByRole('textbox', { name: /password/i }).first(),
  loginSubmitButton: page.getByRole('button', { name: /sign in|login|submit/i }).first(),
  loginRememberCheckbox: page.getByRole('checkbox', { name: /remember/i }).first(),
  loginErrorMessage: page.locator('[role="alert"], [class*="error"], [class*="message"]').first(),

  // Register
  registerEmailInput: page.getByRole('textbox', { name: /email/i }).first(),
  registerPasswordInput: page.getByRole('textbox', { name: /^password/i }).first(),
  registerConfirmPasswordInput: page.getByRole('textbox', { name: /confirm|re-enter/i }).first(),
  registerSubmitButton: page.getByRole('button', { name: /register|sign up|submit/i }).first(),
  registerErrorMessage: page.locator('[role="alert"], [class*="error"]').first(),
  registerSuccessMessage: page.locator('[class*="success"], [class*="message"]').first(),

  // Request Password
  requestPasswordEmailInput: page.getByRole('textbox', { name: /email/i }).first(),
  requestPasswordSubmitButton: page.getByRole('button', { name: /request|submit|send/i }).first(),
  requestPasswordMessage: page.locator('[role="alert"], [class*="message"]').first(),

  // Reset Password
  resetPasswordNewPasswordInput: page.getByRole('textbox', { name: /new password/i }).first(),
  resetPasswordConfirmPasswordInput: page.getByRole('textbox', { name: /confirm|re-enter/i }).first(),
  resetPasswordSubmitButton: page.getByRole('button', { name: /reset|submit/i }).first(),
  resetPasswordMessage: page.locator('[class*="message"], [role="alert"]').first(),
});

export class AuthActions {
  private page: Page;
  private locators: AuthLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = authLocators(page);
  }

  async login(email: string, password: string, rememberMe: boolean = false) {
    await this.locators.loginEmailInput.fill(email);
    await this.locators.loginPasswordInput.fill(password);
    if (rememberMe) {
      await this.locators.loginRememberCheckbox.click({ force: true });
    }
    await this.locators.loginSubmitButton.click();
  }

  async register(email: string, password: string, confirmPassword: string) {
    await this.locators.registerEmailInput.fill(email);
    await this.locators.registerPasswordInput.fill(password);
    await this.locators.registerConfirmPasswordInput.fill(confirmPassword);
    await this.locators.registerSubmitButton.click();
  }

  async requestPassword(email: string) {
    await this.locators.requestPasswordEmailInput.fill(email);
    await this.locators.requestPasswordSubmitButton.click();
  }

  async resetPassword(newPassword: string, confirmPassword: string) {
    await this.locators.resetPasswordNewPasswordInput.fill(newPassword);
    await this.locators.resetPasswordConfirmPasswordInput.fill(confirmPassword);
    await this.locators.resetPasswordSubmitButton.click();
  }
}