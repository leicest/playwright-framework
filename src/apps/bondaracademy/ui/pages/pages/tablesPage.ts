import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { tablesLocators, TablesActions } from '../../locators/pages/tables.locators';

export class TablesPage extends BasePage {
  private readonly L;
  private readonly actions: TablesActions;

  constructor(page: Page) {
    super(page);
    this.L = tablesLocators(page);
    this.actions = new TablesActions(page);
  }

  async openSmartTable() {
    await this.goto('/pages/tables/smart-table');
    await expect(this.page).toHaveURL(/tables\/smart-table/);
  }

  async openTreeGrid() {
    await this.goto('/pages/tables/tree-grid');
    await expect(this.page).toHaveURL(/tables\/tree-grid/);
  }

  async getTableRowCount() {
    return await this.actions.getTableRowCount();
  }

  async searchInTable(searchTerm: string) {
    await this.actions.searchInTable(searchTerm);
  }

  async clickEditButton() {
    await this.actions.clickEditButton();
  }

  async clickDeleteButton() {
    await this.actions.clickDeleteButton();
  }

  async clickAddButton() {
    await this.actions.clickAddButton();
  }

  async expandTreeNode() {
    await this.actions.expandTreeNode();
  }

  async collapseTreeNode() {
    await this.actions.collapseTreeNode();
  }
}