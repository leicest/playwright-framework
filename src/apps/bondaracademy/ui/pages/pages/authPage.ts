import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { authLocators, AuthActions } from '../../locators/pages/auth.locators';

export class AuthPage extends BasePage {
  private readonly L;
  private readonly actions: AuthActions;

  constructor(page: Page) {
    super(page);
    this.L = authLocators(page);
    this.actions = new AuthActions(page);
  }

  async openLogin() {
    await this.goto('/auth/login');
    await expect(this.page).toHaveURL(/auth\/login/);
  }

  async openRegister() {
    await this.goto('/auth/register');
    await expect(this.page).toHaveURL(/auth\/register/);
  }

  async openRequestPassword() {
    await this.goto('/auth/request-password');
    await expect(this.page).toHaveURL(/auth\/request-password/);
  }

  async openResetPassword() {
    await this.goto('/auth/reset-password');
    await expect(this.page).toHaveURL(/auth\/reset-password/);
  }

  async login(email: string, password: string, rememberMe?: boolean) {
    await this.actions.login(email, password, rememberMe);
  }

  async register(email: string, password: string, confirmPassword: string) {
    await this.actions.register(email, password, confirmPassword);
  }

  async requestPassword(email: string) {
    await this.actions.requestPassword(email);
  }

  async resetPassword(newPassword: string, confirmPassword: string) {
    await this.actions.resetPassword(newPassword, confirmPassword);
  }
}