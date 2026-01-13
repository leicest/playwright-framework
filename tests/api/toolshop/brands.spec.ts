import { test, expect } from '../../../src/apps/toolshop/fixtures/test';

test.describe('API (sample) - Toolshop', () => {
  test('GET /brands returns a list', async ({ toolshopApi }) => {
    const brands = await toolshopApi.getBrands();
    expect(Array.isArray(brands)).toBeTruthy();
  });
});
