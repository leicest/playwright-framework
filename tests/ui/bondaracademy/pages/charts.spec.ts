import { test, expect } from '@playwright/test';
import { ChartsPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/chartsPage';

test.describe('Charts - Bondar Academy', () => {
  test('open echarts page', async ({ page }) => {
    const chartsPage = new ChartsPage(page);
    await chartsPage.open();
  });

  test('verify chart exists', async ({ page }) => {
    const chartsPage = new ChartsPage(page);
    await chartsPage.open();

    await chartsPage.verifyChartExists();
  });

  test('hover on chart', async ({ page }) => {
    const chartsPage = new ChartsPage(page);
    await chartsPage.open();

    await chartsPage.hoverOnChart();
  });

  test('click on chart area', async ({ page }) => {
    const chartsPage = new ChartsPage(page);
    await chartsPage.open();

    await chartsPage.clickOnChartArea();
  });
});