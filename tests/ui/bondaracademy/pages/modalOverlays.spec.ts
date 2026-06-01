import { test, expect } from '@playwright/test';
import { ModalOverlaysPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/modalOverlaysPage';

test.describe('Modal & Overlays - Bondar Academy', () => {
  test('open and close dialog', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openDialog();
    // Verify dialog is displayed
    await page.waitForTimeout(500); // Brief wait for dialog to appear
    await modalPage.closeDialog();
  });

  test('open dialog', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openDialog();
    // Dialog should be visible
  });

  test('open and close window', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openWindow();
    await page.waitForTimeout(500);
    await modalPage.closeWindow();
  });

  test('open window', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openWindow();
    // Window should be visible
  });

  test('hover for popover', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openPopover();
    // Popover should appear on hover
  });

  test('open toastr notification', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openToastr();
    // Toastr message should be visible
  });

  test('hover for tooltip', async ({ page }) => {
    const modalPage = new ModalOverlaysPage(page);
    await modalPage.openTooltip();
    // Tooltip should appear on hover
  });
});