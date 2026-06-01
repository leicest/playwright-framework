import { test, expect } from '@playwright/test';
import { TablesPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/tablesPage';

test.describe('Tables & Data - Bondar Academy', () => {
  test('open smart table', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openSmartTable();
  });

  test('get smart table row count', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openSmartTable();

    const rowCount = await tablesPage.getTableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('search in smart table', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openSmartTable();

    await tablesPage.searchInTable('test');
  });

  test('click edit button in smart table', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openSmartTable();

    await tablesPage.clickEditButton();
  });

  test('click add button in smart table', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openSmartTable();

    await tablesPage.clickAddButton();
  });

  test('open tree grid', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openTreeGrid();
  });

  test('expand tree grid node', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openTreeGrid();

    await tablesPage.expandTreeNode();
  });

  test('collapse tree grid node', async ({ page }) => {
    const tablesPage = new TablesPage(page);
    await tablesPage.openTreeGrid();

    await tablesPage.collapseTreeNode();
  });
});