import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { loginLocators } from '../locators/login.locators';

export class LoginPage extends BasePage {
  private readonly L;
  constructor(page: Page) {
    super(page);
    this.L = loginLocators(page);
  }

  async open(loginPath: string): Promise<void> {
    await this.goto(loginPath);
  }

  async login(email: string, password: string): Promise<void> {
    await this.L.email.fill(email);
    await this.L.password.fill(password);
    await this.L.signInButton.click();
    await expect(this.page).not.toHaveURL(/login/i);
  }
}
