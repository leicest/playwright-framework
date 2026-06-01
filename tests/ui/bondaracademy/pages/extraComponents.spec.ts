import { test, expect } from '@playwright/test';
import { ExtraComponentsPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/extraComponentsPage';

test.describe('Extra Components - Bondar Academy', () => {
  test('open calendar', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openCalendar();
  });

  test('select calendar day', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openCalendar();

    await componentsPage.selectCalendarDay(15);
  });

  test('navigate calendar to next month', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openCalendar();

    await componentsPage.navigateCalendarNext();
  });

  test('navigate calendar to previous month', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openCalendar();

    await componentsPage.navigateCalendarPrevious();
  });

  test('open drag and drop', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openDragDrop();
  });

  test('perform drag and drop', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openDragDrop();

    await componentsPage.dragAndDrop(0, 1);
  });

  test('open pdf download', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openPdfDownload();
  });

  test('download file', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openPdfDownload();

    // Note: File download needs special handling in tests
    const downloadPromise = page.waitForEvent('download');
    await componentsPage.downloadFile();
    const download = await downloadPromise;
    expect(download).toBeDefined();
  });

  test('generate PDF', async ({ page }) => {
    const componentsPage = new ExtraComponentsPage(page);
    await componentsPage.openPdfDownload();

    const downloadPromise = page.waitForEvent('download');
    await componentsPage.generatePdf();
    const download = await downloadPromise;
    expect(download).toBeDefined();
  });
});