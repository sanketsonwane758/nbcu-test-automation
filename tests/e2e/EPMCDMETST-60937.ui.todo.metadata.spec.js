const { test, expect } = require('@playwright/test');
const { TodoPage } = require('../pageObjects/todoPage');
const testData = require('../fixtures/test-data.json');

test.describe('EPMCDMETST-60937 - Create Todo metadata fields', () => {
  test('creates a todo with due date, priority and category and shows it on dashboard', async ({ page }) => {
    const todoPage = new TodoPage(page, testData['epmcdmetst-60937'].createTodo);

    await todoPage.goto();
    await todoPage.createTodoWithMetadata();

    // single assertion, value from external json
    await expect(page.getByText(testData['epmcdmetst-60937'].createTodo.title)).toBeVisible();
  });

  test('create form allows setting due date via date input', async ({ page }) => {
    const todoPage = new TodoPage(page, testData['epmcdmetst-60937'].createTodo);

    await todoPage.goto();
    await todoPage.dueDateInput.fill(testData['epmcdmetst-60937'].createTodo.dueDate);

    // single assertion, value from external json
    await expect(todoPage.dueDateInput).toHaveValue(testData['epmcdmetst-60937'].createTodo.dueDate);
  });
});
