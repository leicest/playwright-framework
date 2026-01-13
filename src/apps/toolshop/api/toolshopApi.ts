import { APIRequestContext, expect } from '@playwright/test';
import { getEnv } from '../../../config/env';

export type LoginResponse = { access_token: string; token_type?: string; expires_in?: number };

export class ToolshopApi {
  constructor(private readonly request: APIRequestContext) {}

  private apiBaseUrl(): string {
    const env = getEnv();
    if (!env.apiBaseUrl) throw new Error('API_BASE_URL must be set for API tests.');
    return env.apiBaseUrl.replace(/\/$/, '');
  }

  async getBrands(): Promise<any> {
    const res = await this.request.get(`${this.apiBaseUrl()}/brands`);
    expect(res.ok()).toBeTruthy();
    return await res.json();
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    const res = await this.request.post(`${this.apiBaseUrl()}/users/login`, { data: { email, password } });
    expect(res.ok()).toBeTruthy();
    return await res.json();
  }

  async getInvoices(accessToken: string): Promise<any> {
    const res = await this.request.get(`${this.apiBaseUrl()}/invoices`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    expect(res.ok()).toBeTruthy();
    return await res.json();
  }
}
