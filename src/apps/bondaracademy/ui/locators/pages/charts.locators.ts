import { Page, Locator } from '@playwright/test';

export type ChartsLocators = {
  chartContainer: Locator;
  chartTitle: Locator;
  chartLegend: Locator;
  echartsCanvas: Locator;
};

export const chartsLocators = (page: Page): ChartsLocators => ({
  chartContainer: page.locator('[class*="chart"]').first(),
  chartTitle: page.locator('[class*="chart-title"], h1, h2, h3').first(),
  chartLegend: page.locator('[class*="legend"]'),
  echartsCanvas: page.locator('[role="main"] canvas, [class*="echarts"]').first(),
});

export class ChartsActions {
  private page: Page;
  private locators: ChartsLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = chartsLocators(page);
  }

  async verifyChartExists() {
    await this.locators.chartContainer.waitFor({ state: 'visible' });
  }

  async hoverOnChart() {
    await this.locators.echartsCanvas.hover();
  }

  async clickOnChartArea() {
    const box = await this.locators.echartsCanvas.boundingBox();
    if (box) {
      await this.page.click(`text=`, { position: { x: box.x + box.width / 2, y: box.y + box.height / 2 } });
    }
  }
}