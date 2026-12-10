import { Page, Locator, Dialog } from "@playwright/test";

export class TablePage {
  readonly page: Page;
  readonly tableRowId: Locator;
  readonly editRow: Locator;
  readonly editIcon: Locator;
  readonly emailInput: Locator;
  readonly checkIcon: Locator;
  readonly emailComponent: Locator;
  readonly idRowInput: Locator;
  readonly idRowHeader: Locator;
  readonly allIds: Locator;
  readonly rows: Locator;
  readonly pagination: Locator;
  readonly activePage: Locator;
  readonly deleteIcon: Locator;
  dialog?: Dialog;

  constructor(page: Page) {
    this.page = page;
    this.rows = page.locator("tbody tr");
    this.tableRowId = page.getByRole("row").filter({
      has: page.getByRole("cell").nth(1).getByText("1", { exact: true }),
    });
    this.editRow = page
      .locator("tbody")
      .getByRole("row")
      .filter({ has: page.getByPlaceholder("ID") });

    this.editIcon = this.tableRowId.locator(".nb-edit");
    this.emailInput = this.editRow.getByPlaceholder("E-mail");
    this.checkIcon = this.editRow.locator(".nb-checkmark");
    this.emailComponent = this.tableRowId.locator("td").nth(5);
    this.idRowInput = page.locator("input-filter").getByPlaceholder("ID");
    this.idRowHeader = page
      .locator("a.ng2-smart-sort-link")
      .filter({ has: page.getByText("ID") });
    this.pagination = page.locator("ng2-smart-table-pager");
    this.activePage = page.locator("li.ng2-smart-page-item.active");
    this.deleteIcon = this.tableRowId.locator(".nb-trash");
    this.allIds = page.locator("tbody tr td:nth-child(2)");
  }

  async editFirstRow(email: string) {
    await this.editIcon.click();
    await this.emailInput.fill(email);
    await this.checkIcon.click();
  }

  async filterById(age: string) {
    const ageInput = this.idRowInput;
    await ageInput.clear();
    await ageInput.fill(age);
  }

  async clickPagination(pageNumber: number) {
    await this.pagination
      .getByRole("link", { name: String(pageNumber), exact: true })
      .click();
  }

  async deleteFirstRowCancel() {
    this.page.once("dialog", async (dialog) => {
      await dialog.dismiss();
    });
    await this.deleteIcon.click();
  }

  async deleteFirstRowApprove() {
    this.page.once("dialog", async (dialog) => {
      this.dialog = dialog;
      await dialog.accept();
    });
    await this.deleteIcon.click();
  }

  async sortByIdAsc() {
    await this.idRowHeader.click();
  }

  async sortByIdDesc() {
    await this.idRowHeader.dblclick();
  }

  async getIds(): Promise<number[]> {
    const texts = await this.allIds.allTextContents();
    return texts.map((t) => Number(t.trim()));
  }
}
