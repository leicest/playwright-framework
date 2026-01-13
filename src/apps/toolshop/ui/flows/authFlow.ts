import { Page } from '@playwright/test';
import { getEnv } from '../../../../config/env';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';

export class AuthFlow {
  constructor(private readonly page: Page) {}

  async loginUsingEnvUser(): Promise<void> {
    const { email, password, loginPath } = getEnv();
    if (!email || !password) throw new Error('E2E_EMAIL / E2E_PASSWORD must be set.');
    if (!loginPath) throw new Error('LOGIN_PATH must be set (e.g. /#/auth/login).');

    const home = new HomePage(this.page);
    await home.open();
    await home.goToLogin();

    const login = new LoginPage(this.page);
    await login.login(email, password);
  }
}
