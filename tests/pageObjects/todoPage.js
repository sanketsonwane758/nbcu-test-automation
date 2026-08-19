const { expect } = require('@playwright/test');

class TodoPage {
    constructor(page, data) {
      this.page = page;
      this.data = data;

      this.titleInput = page.getByLabel('Todo title');
      this.descriptionInput = page.getByLabel('Todo description');

      this.prioritySelect = page.getByLabel('Priority');
      this.categorySelect = page.getByLabel('Category');
      this.dueDateInput = page.getByLabel('Due date');

      this.saveButton = page.getByRole('button', { name: data?.saveButtonText || 'Save' });
    }

    async goto() {
      await this.page.goto('/');
      await expect(this.page.getByRole('heading', { name: /todo dashboard/i })).toBeVisible();
    }

    async createTodo() {
      await this.titleInput.fill(this.data.title);
      await this.descriptionInput.fill(this.data.description);
      await this.saveButton.click();
      await expect(this.page.getByText(this.data.title)).toBeVisible();
    }

    async createTodoWithMetadata() {
      await this.titleInput.fill(this.data.title);
      await this.descriptionInput.fill(this.data.description);
      await this.prioritySelect.selectOption(this.data.priority);
      await this.categorySelect.selectOption(this.data.category);
      await this.dueDateInput.fill(this.data.dueDate);
      await this.saveButton.click();
    }
  }

module.exports = { TodoPage };
