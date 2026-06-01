import { test, expect } from '@playwright/test';
import { IotDashboardPage } from '../../../src/apps/bondaracademy/ui/pages/iotDashboardPage';

test.describe('slider tests', () => {
    test('adjust temperature slider to specific value', async ({ page }) => {
        const dashboard = new IotDashboardPage(page);
        await dashboard.open();
        await dashboard.setTemperatureValue(22);
        await dashboard.expectTemperatureValue('22');
    });

});

test.describe.skip('IoT Dashboard - Bondar Academy', () => {
  test('open IoT dashboard', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();
  });

  test('toggle light on and off', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.toggleLight();
    // Add assertion if state changes
  });

  test('toggle roller shades', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.toggleRollerShades();
  });

  test('toggle wireless audio', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.toggleWirelessAudio();
  });

  test('toggle coffee maker', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.toggleCoffeeMaker();
  });

  test('increase temperature', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.increaseTemperature();
    await dashboard.expectTemperatureValue('25'); // Assuming it increases to 25
  });

  test('decrease temperature', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.decreaseTemperature();
    await dashboard.expectTemperatureValue('23'); // Assuming it decreases to 23
  });

  test('set temperature to specific value', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.setTemperatureValue(22);
    await dashboard.expectTemperatureValue('22');
  });

  test('change temperature mode', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.setTemperatureMode(1); // Second mode
  });

  test('increase humidity', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.increaseHumidity();
    await dashboard.expectHumidityValue('88'); // Assuming increases
  });

  test('decrease humidity', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.decreaseHumidity();
    await dashboard.expectHumidityValue('86');
  });

  test('set humidity to specific value', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.setHumidityValue(80);
    await dashboard.expectHumidityValue('80');
  });

  test('change humidity mode', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.setHumidityMode(2);
  });

  test('change energy period', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.changeEnergyPeriod();
  });

  test('select kitchen room', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.selectRoom('Kitchen');
  });

  test('select bedroom room', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.selectRoom('Bedroom');
  });

  test('select contact Nick Jones', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.selectContact('Nick Jones');
  });

  test('change traffic period', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.changeTrafficPeriod();
  });

  test('expand security cameras', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.expandSecurityCameras();
  });

  test('pause camera', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.pauseCamera();
  });

  test('view camera logs', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.viewCameraLogs();
  });

  test('search cameras', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.searchCameras();
  });

  test('setup cameras', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.setupCameras();
  });

  test('verify consumed energy', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.expectConsumedValue('816 kWh');
  });

  test('verify spent amount', async ({ page }) => {
    const dashboard = new IotDashboardPage(page);
    await dashboard.open();

    await dashboard.expectSpentValue('291 USD');
  });
});