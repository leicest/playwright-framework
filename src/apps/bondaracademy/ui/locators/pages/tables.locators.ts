import { Page, Locator } from '@playwright/test';

export type TablesLocators = {
  // Smart Table
  smartTableRows: Locator;
  smartTableCells: Locator;
  smartTableEditButton: Locator;
  smartTableDeleteButton: Locator;
  smartTableAddButton: Locator;
  smartTableSearchInput: Locator;

  // Tree Grid
  treeGridRows: Locator;
  treeGridExpandButton: Locator;
  treeGridCollapseButton: Locator;
};

export const tablesLocators = (page: Page): TablesLocators => ({
  // Smart Table
  smartTableRows: page.locator('table tbody tr'),
  smartTableCells: page.locator('table tbody td'),
  smartTableEditButton: page.getByRole('button', { name: /edit/i }).first(),
  smartTableDeleteButton: page.getByRole('button', { name: /delete|remove/i }).first(),
  smartTableAddButton: page.getByRole('button', { name: /add|new/i }),
  smartTableSearchInput: page.getByRole('textbox', { name: /search/i }),

  // Tree Grid
  treeGridRows: page.locator('[class*="tree"] tr, [role="grid"] [role="row"]'),
  treeGridExpandButton: page.locator('[class*="expand"], [aria-expanded="false"]').first(),
  treeGridCollapseButton: page.locator('[aria-expanded="true"]').first(),
});

export class TablesActions {
  private page: Page;
  private locators: TablesLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = tablesLocators(page);
  }

  async getTableRowCount() {
    const rows = await this.locators.smartTableRows.all();
    return rows.length;
  }

  async searchInTable(searchTerm: string) {
    await this.locators.smartTableSearchInput.fill(searchTerm);
  }

  async clickEditButton() {
    await this.locators.smartTableEditButton.click();
  }

  async clickDeleteButton() {
    await this.locators.smartTableDeleteButton.click();
  }

  async clickAddButton() {
    await this.locators.smartTableAddButton.click();
  }

  async expandTreeNode() {
    await this.locators.treeGridExpandButton.click();
  }

  async collapseTreeNode() {
    await this.locators.treeGridCollapseButton.click();
  }
}