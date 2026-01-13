import { test as base } from '@playwright/test';
import { ToolshopApi } from '../api/toolshopApi';

type Fixtures = { toolshopApi: ToolshopApi };

export const test = base.extend<Fixtures>({
  toolshopApi: async ({ request }, use) => {
    const api = new ToolshopApi(request);
    await use(api);
  }
});

export { expect } from '@playwright/test';
