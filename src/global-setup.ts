import { chromium, FullConfig, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { getEnv } from './config/env';
import { logInfo, logWarn } from './utils/logger';

dotenv.config();

async function globalSetup(_config: FullConfig) {
  const env = getEnv();

  if (!env.email || !env.password || !env.loginPath) {
    logWarn('Skipping storageState setup (set E2E_EMAIL, E2E_PASSWORD, LOGIN_PATH to enable).');
    return;
  }

  const storageDir = path.join(process.cwd(), 'test-results', 'storage');
  fs.mkdirSync(storageDir, { recursive: true });

  const statePath = process.env.AUTH_STORAGE_STATE
    ? path.resolve(process.env.AUTH_STORAGE_STATE)
    : path.join(storageDir, 'auth.json');

  logInfo(`Creating storageState at: ${statePath}`);

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const loginUrl = env.baseUrl.replace(/\/$/, '') + env.loginPath;
  await page.goto(loginUrl);

  // Template login steps - update for your real app if needed
  await page.getByRole('textbox', { name: /email/i }).fill(env.email);
  await page.getByRole('textbox', { name: /password/i }).fill(env.password);
  await page.getByRole('button', { name: /sign in|log in/i }).click();

  // Post-login validation (configure at least one)
  if (env.postLoginUrlRegex) {
    await expect(page).toHaveURL(new RegExp(env.postLoginUrlRegex, 'i'));
  }
  if (env.postLoginVisibleSelector) {
    await expect(page.locator(env.postLoginVisibleSelector)).toBeVisible();
  }

  await context.storageState({ path: statePath });
  await browser.close();

  logInfo('storageState created successfully.');
}

export default globalSetup;
