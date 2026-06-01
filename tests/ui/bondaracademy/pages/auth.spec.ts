import { test, expect } from '@playwright/test';
import { AuthPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/authPage';

test.describe('Auth Pages - Bondar Academy', () => {
  test('open login page', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
  });

  test('login form available', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();
    
    // Verify login form elements are visible
    await expect(page.getByRole('textbox', { name: /email|username/i }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: /password/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in|login|submit/i }).first()).toBeVisible();
  });

  test('login form with remember me option', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openLogin();

    // Verify remember me checkbox is available
    await expect(page.getByRole('checkbox', { name: /remember/i }).first()).toBeVisible();
  });

  test('open register page', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openRegister();
  });

  test('register form available', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openRegister();
    
    // Verify register form elements are visible
    await expect(page.getByRole('textbox', { name: /email/i }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: /^password/i }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: /confirm|re-enter/i }).first()).toBeVisible();
  });

  test('register form password fields visible', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openRegister();

    // Verify password and confirm password fields are visible
    const passwordInputs = page.getByRole('textbox', { name: /password/i });
    await expect(passwordInputs).toHaveCount(2);
  });

  test('open request password page', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openRequestPassword();
  });

  test('request password form available', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openRequestPassword();
    
    // Verify request password form elements are visible
    await expect(page.getByRole('textbox', { name: /email/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /request|submit|send/i }).first()).toBeVisible();
  });

  test('open reset password page', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openResetPassword();
  });

  test('reset password form available', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.openResetPassword();
    
    // Verify reset password form elements are visible
    await expect(page.getByRole('textbox', { name: /new password/i }).first()).toBeVisible();
    await expect(page.getByRole('textbox', { name: /confirm|re-enter/i }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /reset|submit/i }).first()).toBeVisible();
  });
});