import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { chartsLocators, ChartsActions } from '../../locators/pages/charts.locators';

export class ChartsPage extends BasePage {
  private readonly L;
  private readonly actions: ChartsActions;

  constructor(page: Page) {
    super(page);
    this.L = chartsLocators(page);
    this.actions = new ChartsActions(page);
  }

  async open(): Promise<void> {
    await this.goto('/pages/charts/echarts');
    await expect(this.page).toHaveURL(/charts\/echarts/);
  }

  async verifyChartExists() {
    await this.actions.verifyChartExists();
  }

  async hoverOnChart() {
    await this.actions.hoverOnChart();
  }

  async clickOnChartArea() {
    await this.actions.clickOnChartArea();
  }
}