import { Page, Locator } from "@playwright/test";

export class DragAndDropPage {
  readonly page: Page;
  readonly items: Locator[];

  readonly dragDropDoneList: Locator;
  readonly dragDropToDoList: Locator;
  readonly doneItems: Locator;
  readonly toDoItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = [
      page.getByText("Get groceries"),
      page.getByText(" Feed the dog "),
      page.getByText(" Clean my room "),
      page.getByText(" Hangout with friends "),
    ];
    this.dragDropDoneList = page.locator("#drop-list");
    this.dragDropToDoList = page.locator("#todo-list");
    this.doneItems = this.dragDropDoneList.locator(".example-box");
    this.toDoItems = this.dragDropToDoList.locator(".example-box");
  }

  private async dragAllTo(target: Locator) {
    for (const items of this.items) {
      await items.dragTo(target);
    }
  }

  async dragAndDropToDone() {
    await this.dragAllTo(this.dragDropDoneList);
  }

  async dragAndDropToDo() {
    await this.dragAllTo(this.dragDropDoneList);
    await this.dragAllTo(this.dragDropToDoList);
  }
}
