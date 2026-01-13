import { test as base } from '@playwright/test';
import * as fs from 'fs';

const statePath = process.env.AUTH_STORAGE_STATE ?? 'test-results/storage/auth.json';

export const authTest = base.extend({
  storageState: fs.existsSync(statePath) ? statePath : undefined
});

export { expect } from '@playwright/test';
