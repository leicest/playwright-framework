import { Page, Locator } from '@playwright/test';

export type DatepickerLocators = {
  commonDatepickerInput: Locator;
  rangeDatepickerInput: Locator;
  minMaxDatepickerInput: Locator;
  // Calendar navigation and date selection
  calendarMonthYear: Locator;
  calendarPrevButton: Locator;
  calendarNextButton: Locator;
  calendarDays: (day: number) => Locator;
};

export const datepickerLocators = (page: Page): DatepickerLocators => ({
  commonDatepickerInput: page.getByRole('textbox', { name: /form picker/i }),
  rangeDatepickerInput: page.getByRole('textbox', { name: /range picker/i }),
  minMaxDatepickerInput: page.getByRole('textbox', { name: /min max picker/i }),
  // Calendar navigation
  calendarMonthYear: page.getByRole('button').filter({ hasText: /^\w+ \d{4}$/ }),
  calendarPrevButton: page.locator('button[aria-label="Previous"]').or(page.locator('button img[src*="prev"]').locator('..')).first(),
  calendarNextButton: page.locator('button[aria-label="Next"]').or(page.locator('button img[src*="next"]').locator('..')).last(),
  calendarDays: (day: number) => page.locator(`:text("${day}")`).first(),
});

export class DatepickerActions {
  private page: Page;
  private locators: DatepickerLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = datepickerLocators(page);
  }

  async selectCommonDate(date: string) {
    await this.locators.commonDatepickerInput.click();
    // Select date from picker - specific implementation depends on datepicker UI
    await this.page.keyboard.type(date);
  }

  async selectCommonDateFromCalendar(day: number) {
    await this.locators.commonDatepickerInput.click();
    await this.page.waitForTimeout(300); // Wait for calendar to open
    await this.locators.calendarDays(day).click();
  }

  async selectRangeDate(startDate: string, endDate: string) {
    await this.locators.rangeDatepickerInput.click();
    await this.page.keyboard.type(startDate);
    // Implement range selection logic
  }

  async selectRangeDateFromCalendar(startDay: number, endDay: number) {
    await this.locators.rangeDatepickerInput.click();
    await this.page.waitForTimeout(300);
    await this.locators.calendarDays(startDay).click();
    await this.page.waitForTimeout(200);
    await this.locators.calendarDays(endDay).click();
  }

  async selectMinMaxDate(date: string) {
    await this.locators.minMaxDatepickerInput.click();
    await this.page.keyboard.type(date);
  }

  async selectMinMaxDateFromCalendar(day: number) {
    await this.locators.minMaxDatepickerInput.click();
    await this.page.waitForTimeout(300);
    await this.locators.calendarDays(day).click();
  }

  async openCommonDatepicker() {
    await this.locators.commonDatepickerInput.click();
  }

  async openRangeDatepicker() {
    await this.locators.rangeDatepickerInput.click();
  }

  async openMinMaxDatepicker() {
    await this.locators.minMaxDatepickerInput.click();
  }
}