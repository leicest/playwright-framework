import { Page, Locator } from '@playwright/test';

export type ModalOverlaysLocators = {
  // Dialog
  showDialogButton: Locator;
  dialogCloseButton: Locator;
  dialogTitle: Locator;
  dialogContent: Locator;

  // Window
  showWindowButton: Locator;
  windowCloseButton: Locator;
  windowTitle: Locator;

  // Popover
  popoverTrigger: Locator;
  popoverContent: Locator;
  popoverCloseButton: Locator;

  // Toastr
  toastrShowButton: Locator;
  toastrMessages: Locator;
  toastrCloseButton: Locator;

  // Tooltip
  tooltipTrigger: Locator;
  tooltipContent: Locator;
};

export const modalOverlaysLocators = (page: Page): ModalOverlaysLocators => ({
  // Dialog
  showDialogButton: page.getByRole('button', { name: /show dialog/i }),
  dialogCloseButton: page.locator('[role="dialog"] .close-button, [role="dialog"] button:has(svg)').first(),
  dialogTitle: page.locator('[role="dialog"] h1, [role="dialog"] h2, [role="dialog"] h3').first(),
  dialogContent: page.locator('[role="dialog"] [role="main"]'),

  // Window
  showWindowButton: page.getByRole('button', { name: /show window/i }),
  windowCloseButton: page.locator('[class*="window"] .close-button, [class*="window"] button:has(svg)').first(),
  windowTitle: page.locator('[class*="window"] h1, [class*="window"] h2').first(),

  // Popover
  popoverTrigger: page.getByRole('button', { name: /popover/i }).first(),
  popoverContent: page.locator('[role="tooltip"], [class*="popover"]'),
  popoverCloseButton: page.locator('[role="tooltip"] button, [class*="popover"] button').first(),

  // Toastr
  toastrShowButton: page.getByRole('button', { name: /show toastr/i }),
  toastrMessages: page.locator('[class*="toastr"]'),
  toastrCloseButton: page.locator('[class*="toastr"] button'),

  // Tooltip
  tooltipTrigger: page.locator('[title], [data-tooltip]').first(),
  tooltipContent: page.locator('[role="tooltip"]'),
});

export class ModalOverlaysActions {
  private page: Page;
  private locators: ModalOverlaysLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = modalOverlaysLocators(page);
  }

  async openDialog() {
    await this.locators.showDialogButton.click();
  }

  async closeDialog() {
    await this.locators.dialogCloseButton.click();
  }

  async openWindow() {
    await this.locators.showWindowButton.click();
  }

  async closeWindow() {
    await this.locators.windowCloseButton.click();
  }

  async hoverForPopover() {
    await this.locators.popoverTrigger.hover();
  }

  async closePopover() {
    await this.locators.popoverCloseButton.click();
  }

  async showToastr() {
    await this.locators.toastrShowButton.click();
  }

  async closeToastr() {
    await this.locators.toastrCloseButton.click();
  }

  async hoverForTooltip() {
    await this.locators.tooltipTrigger.hover();
  }
}