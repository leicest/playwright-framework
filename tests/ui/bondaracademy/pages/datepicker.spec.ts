import { test, expect } from '@playwright/test';
import { DatepickerPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/datepickerPage';

test.describe('Datepicker - Bondar Academy', () => {
  test('open common datepicker', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.openCommonDatepicker();
  });

  test('select common date via keyboard input', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectCommonDate('01/15/2026');
  });

  test('select common date from calendar', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectCommonDateFromCalendar(15);
  });

  test('open range datepicker', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.openRangeDatepicker();
  });

  test('select range dates via keyboard input', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectRangeDate('01/01/2026', '01/31/2026');
  });

  test('select range dates from calendar', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectRangeDateFromCalendar(1, 31);
  });

  test('open min max datepicker', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.openMinMaxDatepicker();
  });

  test('select min max date via keyboard input', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectMinMaxDate('01/15/2026');
  });

  test('select min max date from calendar', async ({ page }) => {
    const datePickerPage = new DatepickerPage(page);
    await datePickerPage.open();

    await datePickerPage.selectMinMaxDateFromCalendar(15);
  });
});