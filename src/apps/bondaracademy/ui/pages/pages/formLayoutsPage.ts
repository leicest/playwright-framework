import { expect, Page } from '@playwright/test';
import { BasePage } from '../../../../../ui/pages/basePage';
import { formLayoutsLocators, FormLayoutsActions } from '../../locators/pages/formLayouts.locators';

export class FormLayoutsPage extends BasePage {
  private readonly L;
  private readonly actions: FormLayoutsActions;

  constructor(page: Page) {
    super(page);
    this.L = formLayoutsLocators(page);
    this.actions = new FormLayoutsActions(page);
  }

  async open(): Promise<void> {
    await this.goto('/pages/forms/layouts');
    await expect(this.page).toHaveURL(/forms\/layouts/);
  }

  async fillInlineForm(name: string, email: string, rememberMe?: boolean) {
    await this.actions.fillInlineForm(name, email, rememberMe);
  }

  async fillGridForm(email: string, password: string, selectedOption: string, rememberMe?: boolean) {
    await this.actions.fillGridForm(email, password, selectedOption, rememberMe);
  }

  async fillFormWithoutLabels(recipients: string, subject: string, message: string) {
    await this.actions.fillFormWithoutLabels(recipients, subject, message);
  }

  async fillBasicForm(email: string, password: string, checkMeOut?: boolean) {
    await this.actions.fillBasicForm(email, password, checkMeOut);
  }

  async fillBlockForm(firstName: string, lastName: string, email: string, website: string) {
    await this.actions.fillBlockForm(firstName, lastName, email, website);
  }

  async fillHorizontalForm(email: string, password: string, rememberMe?: boolean) {
    await this.actions.fillHorizontalForm(email, password, rememberMe);
  }
}