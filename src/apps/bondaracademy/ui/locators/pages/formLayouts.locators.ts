import { Page, Locator } from '@playwright/test';

export type FormLayoutsLocators = {
  // Inline form
  inlineNameInput: Locator;
  inlineEmailInput: Locator;
  inlineRememberCheckbox: Locator;
  inlineSubmitButton: Locator;

  // Using the Grid
  gridEmailInput: Locator;
  gridPasswordInput: Locator;
  gridOption1Radio: Locator;
  gridOption2Radio: Locator;
  gridDisabledRadio: Locator;
  gridSignInButton: Locator;

  // Form without labels
  recipientsInput: Locator;
  subjectInput: Locator;
  messageInput: Locator;
  sendButton: Locator;

  // Basic form
  basicEmailInput: Locator;
  basicPasswordInput: Locator;
  basicCheckmeoutCheckbox: Locator;
  basicSubmitButton: Locator;

  // Block form
  blockFirstNameInput: Locator;
  blockLastNameInput: Locator;
  blockEmailInput: Locator;
  blockWebsiteInput: Locator;
  blockSubmitButton: Locator;

  // Horizontal form
  horizontalEmailInput: Locator;
  horizontalPasswordInput: Locator;
  horizontalRememberCheckbox: Locator;
  horizontalSignInButton: Locator;
};

export const formLayoutsLocators = (page: Page): FormLayoutsLocators => ({
  // Inline form
  inlineNameInput: page.getByRole('textbox', { name: /jane doe/i }).first(),
  inlineEmailInput: page.getByRole('textbox', { name: /email/i }).nth(0),
  inlineRememberCheckbox: page.getByRole('checkbox', { name: /remember me/i }).first(),
  inlineSubmitButton: page.getByRole('button', { name: /submit/i }).first(),

  // Using the Grid
  gridEmailInput: page.getByRole('textbox', { name: /email/i }).nth(1),
  gridPasswordInput: page.getByRole('textbox', { name: /password/i }).first(),
  gridOption1Radio: page.getByRole('radio', { name: /option 1/i }),
  gridOption2Radio: page.getByRole('radio', { name: /option 2/i }),
  gridDisabledRadio: page.getByRole('radio', { name: /disabled option/i }),
  gridSignInButton: page.getByRole('button', { name: /sign in/i }).first(),

  // Form without labels
  recipientsInput: page.getByRole('textbox', { name: /recipients/i }),
  subjectInput: page.getByRole('textbox', { name: /subject/i }),
  messageInput: page.getByRole('textbox', { name: /message/i }),
  sendButton: page.getByRole('button', { name: /send/i }),

  // Basic form
  basicEmailInput: page.getByRole('textbox', { name: /email address/i }),
  basicPasswordInput: page.getByRole('textbox', { name: /password/i }).nth(1),
  basicCheckmeoutCheckbox: page.getByRole('checkbox', { name: /check me out/i }),
  basicSubmitButton: page.getByRole('button', { name: /submit/i }).nth(1),

  // Block form
  blockFirstNameInput: page.getByRole('textbox', { name: /first name/i }),
  blockLastNameInput: page.getByRole('textbox', { name: /last name/i }),
  blockEmailInput: page.getByRole('textbox', { name: /email/i }).nth(2),
  blockWebsiteInput: page.getByRole('textbox', { name: /website/i }),
  blockSubmitButton: page.getByRole('button', { name: /submit/i }).nth(2),

  // Horizontal form
  horizontalEmailInput: page.getByRole('textbox', { name: /email/i }).nth(3),
  horizontalPasswordInput: page.getByRole('textbox', { name: /password/i }).nth(2),
  horizontalRememberCheckbox: page.getByRole('checkbox', { name: /remember me/i }).nth(1),
  horizontalSignInButton: page.getByRole('button', { name: /sign in/i }).nth(1),
});

export class FormLayoutsActions {
  private page: Page;
  private locators: FormLayoutsLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = formLayoutsLocators(page);
  }

  async fillInlineForm(name: string, email: string, rememberMe?: boolean) {
    await this.locators.inlineNameInput.fill(name);
    await this.locators.inlineEmailInput.fill(email);
    if (rememberMe) {
      await this.locators.inlineRememberCheckbox.click({ force: true });
    }
    await this.locators.inlineSubmitButton.click();
  }

  async fillGridForm(email: string, password: string, selectedOption: string, rememberMe: boolean = false) {
    await this.locators.gridEmailInput.fill(email);
    await this.locators.gridPasswordInput.fill(password);
    
    if (selectedOption === 'Option 1') {
      await this.locators.gridOption1Radio.click({ force: true });
    } else if (selectedOption === 'Option 2') {
      await this.locators.gridOption2Radio.click({ force: true });
    }
    
    await this.locators.gridSignInButton.click();
  }

  async fillFormWithoutLabels(recipients: string, subject: string, message: string) {
    await this.locators.recipientsInput.fill(recipients);
    await this.locators.subjectInput.fill(subject);
    await this.locators.messageInput.fill(message);
    await this.locators.sendButton.click();
  }

  async fillBasicForm(email: string, password: string, checkMeOut: boolean = false) {
    await this.locators.basicEmailInput.fill(email);
    await this.locators.basicPasswordInput.fill(password);
    if (checkMeOut) {
      await this.locators.basicCheckmeoutCheckbox.click({ force: true });
    }
    await this.locators.basicSubmitButton.click();
  }

  async fillBlockForm(firstName: string, lastName: string, email: string, website: string) {
    await this.locators.blockFirstNameInput.fill(firstName);
    await this.locators.blockLastNameInput.fill(lastName);
    await this.locators.blockEmailInput.fill(email);
    await this.locators.blockWebsiteInput.fill(website);
    await this.locators.blockSubmitButton.click();
  }

  async fillHorizontalForm(email: string, password: string, rememberMe: boolean = false) {
    await this.locators.horizontalEmailInput.fill(email);
    await this.locators.horizontalPasswordInput.fill(password);
    if (rememberMe) {
      await this.locators.horizontalRememberCheckbox.click({ force: true });
    }
    await this.locators.horizontalSignInButton.click();
  }
}