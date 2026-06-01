import { Page, Locator } from '@playwright/test';

export type ExtraComponentsLocators = {
  // Calendar
  calendarDayButton: (day: number) => Locator;
  calendarHeader: Locator;
  calendarPrevButton: Locator;
  calendarNextButton: Locator;

  // Drag & Drop
  dragSourceItem: Locator;
  dropTargetArea: Locator;
  dragItems: Locator;

  // PDF Download
  downloadButton: Locator;
  generatePdfButton: Locator;
};

export const extraComponentsLocators = (page: Page): ExtraComponentsLocators => ({
  // Calendar
  calendarDayButton: (day: number) => page.getByRole('button', { name: day.toString() }),
  calendarHeader: page.locator('[class*="calendar-header"]'),
  calendarPrevButton: page.getByRole('button', { name: /prev|previous|<|‹/i }).first(),
  calendarNextButton: page.getByRole('button', { name: /next|>|›/i }).first(),

  // Drag & Drop
  dragSourceItem: page.locator('[draggable="true"]').first(),
  dropTargetArea: page.locator('[class*="drop"], [data-drop-zone]').first(),
  dragItems: page.locator('[draggable="true"]'),

  // PDF Download
  downloadButton: page.getByRole('button', { name: /download/i }).first(),
  generatePdfButton: page.getByRole('button', { name: /pdf|generate/i }).first(),
});

export class ExtraComponentsActions {
  private page: Page;
  private locators: ExtraComponentsLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = extraComponentsLocators(page);
  }

  async selectCalendarDay(day: number) {
    await this.locators.calendarDayButton(day).click();
  }

  async navigateCalendarNext() {
    await this.locators.calendarNextButton.click();
  }

  async navigateCalendarPrevious() {
    await this.locators.calendarPrevButton.click();
  }

  async dragAndDrop(sourceIndex: number = 0, targetIndex: number = 1) {
    const dragItems = await this.locators.dragItems.all();
    if (dragItems.length > sourceIndex) {
      await dragItems[sourceIndex].dragTo(this.locators.dropTargetArea);
    }
  }

  async downloadFile() {
    await this.locators.downloadButton.click();
  }

  async generatePdf() {
    await this.locators.generatePdfButton.click();
  }
}