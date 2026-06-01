import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { extraComponentsLocators, ExtraComponentsActions } from '../../locators/pages/extraComponents.locators';

export class ExtraComponentsPage extends BasePage {
  private readonly L;
  private readonly actions: ExtraComponentsActions;

  constructor(page: Page) {
    super(page);
    this.L = extraComponentsLocators(page);
    this.actions = new ExtraComponentsActions(page);
  }

  async openCalendar() {
    await this.page.goto('/pages/extra-components/calendar');
    await expect(this.page).toHaveURL(/extra-components\/calendar/);
  }

  async selectCalendarDay(day: number) {
    await this.actions.selectCalendarDay(day);
  }

  async navigateCalendarNext() {
    await this.actions.navigateCalendarNext();
  }

  async navigateCalendarPrevious() {
    await this.actions.navigateCalendarPrevious();
  }

  async openDragDrop() {
    await this.page.goto('/pages/extra-components/drag-drop');
    await expect(this.page).toHaveURL(/extra-components\/drag-drop/);
  }

  async dragAndDrop(sourceIndex?: number, targetIndex?: number) {
    await this.actions.dragAndDrop(sourceIndex, targetIndex);
  }

  async openPdfDownload() {
    await this.page.goto('/pages/extra-components/pdf-download');
    await expect(this.page).toHaveURL(/extra-components\/pdf-download/);
  }

  async downloadFile() {
    await this.actions.downloadFile();
  }

  async generatePdf() {
    await this.actions.generatePdf();
  }
}