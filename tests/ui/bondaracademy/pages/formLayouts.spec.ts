import { test, expect } from '@playwright/test';
import { FormLayoutsPage } from '../../../../src/apps/bondaracademy/ui/pages/pages/formLayoutsPage';

test.describe('Form Layouts - Bondar Academy', () => {
  test('fill inline form', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillInlineForm('John Doe', 'john@example.com', true);
  });

  test('fill inline form without remember me', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillInlineForm('Jane Smith', 'jane@example.com', false);
  });

  test('fill grid form with option 1', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillGridForm('user@example.com', 'password123', 'Option 1');
  });

  test('fill grid form with option 2', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillGridForm('user@example.com', 'password123', 'Option 2');
  });

  test('fill form without labels', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillFormWithoutLabels('recipient@example.com', 'Test Subject', 'Test message body');
  });

  test('fill basic form', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillBasicForm('basic@example.com', 'password456', true);
  });

  test('fill basic form without checkbox', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillBasicForm('basic@example.com', 'password456', false);
  });

  test('fill block form', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillBlockForm('John', 'Doe', 'john@example.com', 'https://johndoe.com');
  });

  test('fill horizontal form', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillHorizontalForm('horizontal@example.com', 'password789', true);
  });

  test('fill horizontal form without remember', async ({ page }) => {
    const formPage = new FormLayoutsPage(page);
    await formPage.open();

    await formPage.fillHorizontalForm('horizontal@example.com', 'password789', false);
  });
});