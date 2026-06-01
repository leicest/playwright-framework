import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../ui/pages/basePage';
import { iotDashboardLocators, IotDashboardActions } from '../locators/iotDashboard.locators';

export class IotDashboardPage extends BasePage {
  private readonly L;
  private readonly actions: IotDashboardActions;

  constructor(page: Page) {
    super(page);
    this.L = iotDashboardLocators(page);
    this.actions = new IotDashboardActions(page);
  }

  async open(): Promise<void> {
    await this.goto('/pages/iot-dashboard');
    await expect(this.page).toHaveURL(/iot-dashboard/);
  }

  // Device controls
  async toggleLight() {
    await this.actions.toggleLight();
  }

  async toggleRollerShades() {
    await this.actions.toggleRollerShades();
  }

  async toggleWirelessAudio() {
    await this.actions.toggleWirelessAudio();
  }

  async toggleCoffeeMaker() {
    await this.actions.toggleCoffeeMaker();
  }

  // Temperature
  async increaseTemperature() {
    await this.actions.increaseTemperature();
  }

  async decreaseTemperature() {
    await this.actions.decreaseTemperature();
  }

  async setTemperatureMode(modeIndex: number) {
    await this.actions.setTemperatureMode(modeIndex);
  }

  async setTemperatureValue(targetValue: number) {
    await this.actions.setTemperatureValue(targetValue);
  }

  // Humidity
  async increaseHumidity() {
    await this.actions.increaseHumidity();
  }

  async decreaseHumidity() {
    await this.actions.decreaseHumidity();
  }

  async setHumidityMode(modeIndex: number) {
    await this.actions.setHumidityMode(modeIndex);
  }

  async setHumidityValue(targetValue: number) {
    await this.actions.setHumidityValue(targetValue);
  }

  // Energy
  async changeEnergyPeriod() {
    await this.actions.changeEnergyPeriod();
  }

  // Room Management
  async selectRoom(room: string) {
    await this.actions.selectRoom(room);
  }

  // Contacts
  async selectContact(contactName: string) {
    await this.actions.selectContact(contactName);
  }

  // Traffic
  async changeTrafficPeriod() {
    await this.actions.changeTrafficPeriod();
  }

  // Security Cameras
  async expandSecurityCameras() {
    await this.actions.expandSecurityCameras();
  }

  async pauseCamera() {
    await this.actions.pauseCamera();
  }

  async viewCameraLogs() {
    await this.actions.viewCameraLogs();
  }

  async searchCameras() {
    await this.actions.searchCameras();
  }

  async setupCameras() {
    await this.actions.setupCameras();
  }

  // Assertions
  async expectTemperatureValue(expected: string) {
    await expect(this.L.temperatureValue).toContainText(expected);
  }

  async expectHumidityValue(expected: string) {
    await expect(this.L.humidityValue).toContainText(expected);
  }

  async expectConsumedValue(expected: string) {
    await expect(this.L.consumedValue).toContainText(expected);
  }

  async expectSpentValue(expected: string) {
    await expect(this.L.spentValue).toContainText(expected);
  }
}