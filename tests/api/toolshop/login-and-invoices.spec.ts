import { test, expect } from '../../../src/apps/toolshop/fixtures/test';
import { getEnv } from '../../../src/config/env';

test.describe('API (sample) - Authenticated endpoints', () => {
  test('login then GET /invoices (requires credentials)', async ({ toolshopApi }) => {
    const { email, password } = getEnv();
    test.skip(!email || !password, 'Set E2E_EMAIL and E2E_PASSWORD to run authenticated API test.');

    const login = await toolshopApi.login(email!, password!);
    expect(login.access_token).toBeTruthy();

    const invoices = await toolshopApi.getInvoices(login.access_token);
    expect(invoices).toBeTruthy();
  });
});
