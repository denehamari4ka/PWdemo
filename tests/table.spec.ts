import { test, expect } from "./fixtures";
import { TablePage } from "../page-objects/table";

test("Edit email in first row", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  await tablePage.editFirstRow("test@test.com");
  await expect(tablePage.emailComponent).toHaveText("test@test.com");
});

test("Filtering by ID", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  const idCells = tablePage.rows.locator("td:nth-child(2)");

  for (const id of ["1", "5", "10"]) {
    await tablePage.filterById(id);
    await expect(idCells.first()).toContainText(id);

    for (const cell of await idCells.all()) {
      await expect(cell).toContainText(id);
    }
  }
});

test("Pagination", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  for (const pageNumber of [2, 3, 4]) {
    await tablePage.clickPagination(pageNumber);

    await expect(tablePage.activePage).toContainText(String(pageNumber));
  }
});

test("Cancel deleting first Row", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  await tablePage.deleteFirstRowCancel();

  // expect(tablePage.dialog?.type()).toBe("confirm");
  // expect(tablePage.dialog?.message()).toBe("Are you sure you want to delete?");
  expect(tablePage.tableRowId).toHaveCount(1);
});

test("Approve deleting first Row", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();
  await tablePage.deleteFirstRowApprove();
  expect(tablePage.tableRowId).toHaveCount(0);
});

test("Sort by ID ascending", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  await tablePage.sortByIdAsc();
  await expect(tablePage.idRowHeader).toHaveClass(/asc/);

  const ids = await tablePage.getIds();
  expect(ids).toEqual([...ids].sort((a, b) => a - b));
});

test("Sort by ID descending", async ({ page, navigation }) => {
  const tablePage = new TablePage(page);
  await navigation.navigationToTablesPage();

  await tablePage.sortByIdDesc();
  await expect(tablePage.idRowHeader).toHaveClass(/desc/);
  const ids = await tablePage.getIds();
  expect(ids).toEqual([...ids].sort((a, b) => b - a));
});
