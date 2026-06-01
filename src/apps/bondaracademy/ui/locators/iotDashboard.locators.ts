import { Page, Locator } from '@playwright/test';

export type IotDashboardLocators = {
  // Navigation
  iotDashboardLink: Locator;
  formsLink: Locator;
  modalOverlaysLink: Locator;
  extraComponentsLink: Locator;
  chartsLink: Locator;
  tablesDataLink: Locator;
  authLink: Locator;

  // Device controls
  lightButton: Locator;
  rollerShadesButton: Locator;
  wirelessAudioButton: Locator;
  coffeeMakerButton: Locator;

  // Temperature
  temperatureLink: Locator;
  temperatureValue: Locator;
  temperatureIncreaseButton: Locator;
  temperatureDecreaseButton: Locator;
  temperatureModeRadios: Locator;
  temperatureSlider: Locator;


  // Humidity
  humidityLink: Locator;
  humidityValue: Locator;
  humidityIncreaseButton: Locator;
  humidityDecreaseButton: Locator;
  humidityModeRadios: Locator;

  // Energy
  consumedValue: Locator;
  spentValue: Locator;
  energyPeriodButton: Locator;

  // Room Management
  roomManagementTitle: Locator;
  kitchenRoom: Locator;
  bedroomRoom: Locator;
  hallwayRoom: Locator;
  livingRoomRoom: Locator;

  // Contacts
  contactsLink: Locator;
  recentLink: Locator;
  contactItems: Locator;

  // Solar Energy
  solarEnergyTitle: Locator;
  solarEnergyValue: Locator;

  // UI Kitten card
  uiKittenCard: Locator;

  // Traffic Consumption
  trafficConsumptionTitle: Locator;
  trafficPeriodButton: Locator;

  // Weather
  weatherLocation: Locator;
  weatherDate: Locator;
  weatherTemp: Locator;
  weatherMax: Locator;
  weatherMin: Locator;
  weatherWind: Locator;
  weatherHumidity: Locator;
  weatherForecast: Locator;

  // Security Cameras
  securityCamerasTitle: Locator;
  securityExpandButton: Locator;
  securitySettingsButton: Locator;
  cameraPauseButton: Locator;
  cameraLogsButton: Locator;
  cameraSearchButton: Locator;
  cameraSetupButton: Locator;

  // Footer
  akveoLink: Locator;
  bondarAcademyLink: Locator;
};

export const iotDashboardLocators = (page: Page): IotDashboardLocators => ({
  // Navigation
  iotDashboardLink: page.getByRole('link', { name: 'IoT Dashboard' }),
  formsLink: page.getByRole('link', { name: 'Forms' }),
  modalOverlaysLink: page.getByRole('link', { name: 'Modal & Overlays' }),
  extraComponentsLink: page.getByRole('link', { name: 'Extra Components' }),
  chartsLink: page.getByRole('link', { name: 'Charts' }),
  tablesDataLink: page.getByRole('link', { name: 'Tables & Data' }),
  authLink: page.getByRole('link', { name: 'Auth' }),

  // Device controls
  lightButton: page.getByRole('button', { name: 'Light' }),
  rollerShadesButton: page.getByRole('button', { name: 'Roller Shades' }),
  wirelessAudioButton: page.getByRole('button', { name: 'Wireless Audio' }),
  coffeeMakerButton: page.getByRole('button', { name: 'Coffee Maker' }),

  // Temperature
  temperatureLink: page.getByRole('link', { name: 'Temperature' }),
  temperatureValue: page.locator('.slider-value-container').first(),
  temperatureIncreaseButton: page.locator('button').filter({ has: page.locator('img') }).first(), // Assuming first img button is increase
  temperatureDecreaseButton: page.locator('button').filter({ has: page.locator('img') }).nth(1), // Assuming second is decrease
  temperatureModeRadios: page.locator('input[type="radio"]').first().locator('..').locator('..'), // Container of radios
  temperatureSlider: page.locator('.svg-container > svg').first(),
  // Humidity
  humidityLink: page.getByRole('link', { name: 'Humidity' }),
  humidityValue: page.locator('.slider-value-container').nth(1),
  humidityIncreaseButton: page.locator('button').filter({ has: page.locator('img') }).nth(2), // Adjust indices
  humidityDecreaseButton: page.locator('button').filter({ has: page.locator('img') }).nth(3),
  humidityModeRadios: page.locator('input[type="radio"]').nth(1).locator('..').locator('..'),

  // Energy
  consumedValue: page.locator('text=Consumed').locator('..').locator('text=816 kWh'),
  spentValue: page.locator('text=Spent').locator('..').locator('text=291 USD'),
  energyPeriodButton: page.getByRole('button', { name: 'week' }),

  // Room Management
  roomManagementTitle: page.locator('text=Room Management'),
  kitchenRoom: page.locator('text=Kitchen'),
  bedroomRoom: page.locator('text=Bedroom'),
  hallwayRoom: page.locator('text=Hallway'),
  livingRoomRoom: page.locator('text=Living Room'),

  // Contacts
  contactsLink: page.getByRole('link', { name: 'Contacts' }),
  recentLink: page.getByRole('link', { name: 'Recent' }),
  contactItems: page.locator('[class*="contact"]'), // Adjust selector

  // Solar Energy
  solarEnergyTitle: page.locator('text=Solar Energy Consumption'),
  solarEnergyValue: page.locator('text=6.421 kWh'),

  // UI Kitten card
  uiKittenCard: page.locator('text=UI Kitten'),

  // Traffic Consumption
  trafficConsumptionTitle: page.locator('text=Traffic Consumption'),
  trafficPeriodButton: page.getByRole('button', { name: 'month' }),

  // Weather
  weatherLocation: page.locator('text=New York'),
  weatherDate: page.locator('text=Mon 29 May'),
  weatherTemp: page.locator('text=20°'),
  weatherMax: page.locator('text=max 23°'),
  weatherMin: page.locator('text=min 19°'),
  weatherWind: page.locator('text=wind 4 km/h'),
  weatherHumidity: page.locator('text=hum 87%'),
  weatherForecast: page.locator('[class*="forecast"]'), // Adjust

  // Security Cameras
  securityCamerasTitle: page.locator('text=Security Cameras'),
  securityExpandButton: page.getByRole('button', { name: '' }),
  securitySettingsButton: page.locator('button').filter({ has: page.locator('img') }).last(), // Adjust
  cameraPauseButton: page.locator('text=Pause'),
  cameraLogsButton: page.locator('text=Logs'),
  cameraSearchButton: page.locator('text=Search'),
  cameraSetupButton: page.locator('text=Setup'),

  // Footer
  akveoLink: page.getByRole('link', { name: 'Akveo' }),
  bondarAcademyLink: page.getByRole('link', { name: 'Bondar Academy' }),
});

// User Actions
export class IotDashboardActions {
  private page: Page;
  private locators: IotDashboardLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = iotDashboardLocators(page);
  }

  async toggleLight() {
    await this.locators.lightButton.click();
  }

  async toggleRollerShades() {
    await this.locators.rollerShadesButton.click();
  }

  async toggleWirelessAudio() {
    await this.locators.wirelessAudioButton.click();
  }

  async toggleCoffeeMaker() {
    await this.locators.coffeeMakerButton.click();
  }

  async increaseTemperature() {
    await this.locators.temperatureIncreaseButton.click();
  }

  async increateTemperatureUsingSlider(targetValue: number) {
    const slider = this.locators.temperatureSlider;
    const box = await slider.boundingBox();
    
  }

  async decreaseTemperature() {
    await this.locators.temperatureDecreaseButton.click();
  }

  async setTemperatureMode(modeIndex: number) {
    await this.locators.temperatureModeRadios.locator('input[type="radio"]').nth(modeIndex).check();
  }

  async increaseHumidity() {
    await this.locators.humidityIncreaseButton.click();
  }

  async decreaseHumidity() {
    await this.locators.humidityDecreaseButton.click();
  }

  async setHumidityMode(modeIndex: number) {
    await this.locators.humidityModeRadios.locator('input[type="radio"]').nth(modeIndex).check();
  }

  async changeEnergyPeriod() {
    await this.locators.energyPeriodButton.click();
  }

  async selectRoom(room: string) {
    await this.page.locator(`text=${room}`).click();
  }

  async selectContact(contactName: string) {
    await this.page.locator(`text=${contactName}`).click();
  }

  async changeTrafficPeriod() {
    await this.locators.trafficPeriodButton.click();
  }

  async expandSecurityCameras() {
    await this.locators.securityExpandButton.click();
  }

  async pauseCamera() {
    await this.locators.cameraPauseButton.click();
  }

  async viewCameraLogs() {
    await this.locators.cameraLogsButton.click();
  }

  async searchCameras() {
    await this.locators.cameraSearchButton.click();
  }

  async setupCameras() {
    await this.locators.cameraSetupButton.click();
  }

  // For sliders, since custom, use increase/decrease or mouse drag if possible
  async setTemperatureValue(targetValue: number) {
    const current = await this.locators.temperatureValue.textContent();
    const currentNum = parseInt(current?.replace('°', '').trim() || '24');
    const diff = targetValue - currentNum;
    for (let i = 0; i < Math.abs(diff); i++) {
      if (diff > 0) {
        await this.increaseTemperature();
      } else {
        await this.decreaseTemperature();
      }
    }
  }

  async setHumidityValue(targetValue: number) {
    const current = await this.locators.humidityValue.textContent();
    const currentNum = parseInt(current?.trim() || '87');
    const diff = targetValue - currentNum;
    for (let i = 0; i < Math.abs(diff); i++) {
      if (diff > 0) {
        await this.increaseHumidity();
      } else {
        await this.decreaseHumidity();
      }
    }
  }
}