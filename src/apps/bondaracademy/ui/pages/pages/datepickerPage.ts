import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { datepickerLocators, DatepickerActions } from '../../locators/pages/datepicker.locators';

export class DatepickerPage extends BasePage {
  private readonly L;
  private readonly actions: DatepickerActions;

  constructor(page: Page) {
    super(page);
    this.L = datepickerLocators(page);
    this.actions = new DatepickerActions(page);
  }

  async open(): Promise<void> {
    await this.goto('/pages/forms/datepicker');
    await expect(this.page).toHaveURL(/forms\/datepicker/);
  }

  async selectCommonDate(date: string) {
    await this.actions.selectCommonDate(date);
  }

  async selectCommonDateFromCalendar(day: number) {
    await this.actions.selectCommonDateFromCalendar(day);
  }

  async selectRangeDate(startDate: string, endDate: string) {
    await this.actions.selectRangeDate(startDate, endDate);
  }

  async selectRangeDateFromCalendar(startDay: number, endDay: number) {
    await this.actions.selectRangeDateFromCalendar(startDay, endDay);
  }

  async selectMinMaxDate(date: string) {
    await this.actions.selectMinMaxDate(date);
  }

  async selectMinMaxDateFromCalendar(day: number) {
    await this.actions.selectMinMaxDateFromCalendar(day);
  }

  async openCommonDatepicker() {
    await this.actions.openCommonDatepicker();
  }

  async openRangeDatepicker() {
    await this.actions.openRangeDatepicker();
  }

  async openMinMaxDatepicker() {
    await this.actions.openMinMaxDatepicker();
  }
}