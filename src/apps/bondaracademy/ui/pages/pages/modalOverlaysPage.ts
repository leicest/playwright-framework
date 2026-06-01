import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { modalOverlaysLocators, ModalOverlaysActions } from '../../locators/pages/modalOverlays.locators';

export class ModalOverlaysPage extends BasePage {
  private readonly L;
  private readonly actions: ModalOverlaysActions;

  constructor(page: Page) {
    super(page);
    this.L = modalOverlaysLocators(page);
    this.actions = new ModalOverlaysActions(page);
  }

  async openDialog() {
    await this.page.goto('/pages/modal-overlays/dialog');
    await expect(this.page).toHaveURL(/modal-overlays\/dialog/);
    await this.actions.openDialog();
  }

  async closeDialog() {
    await this.actions.closeDialog();
  }

  async openWindow() {
    await this.page.goto('/pages/modal-overlays/window');
    await expect(this.page).toHaveURL(/modal-overlays\/window/);
    await this.actions.openWindow();
  }

  async closeWindow() {
    await this.actions.closeWindow();
  }

  async openPopover() {
    await this.page.goto('/pages/modal-overlays/popover');
    await expect(this.page).toHaveURL(/modal-overlays\/popover/);
    await this.actions.hoverForPopover();
  }

  async closePopover() {
    await this.actions.closePopover();
  }

  async openToastr() {
    await this.page.goto('/pages/modal-overlays/toastr');
    await expect(this.page).toHaveURL(/modal-overlays\/toastr/);
    await this.actions.showToastr();
  }

  async openTooltip() {
    await this.page.goto('/pages/modal-overlays/tooltip');
    await expect(this.page).toHaveURL(/modal-overlays\/tooltip/);
    await this.actions.hoverForTooltip();
  }
}