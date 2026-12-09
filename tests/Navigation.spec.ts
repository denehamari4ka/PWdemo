import { test, expect } from "@playwright/test";
import { NavigationPage } from "../page-objects/navigationPage";

let navigation: NavigationPage;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  navigation = new NavigationPage(page);
});

test("Navigate to Login Page", async ({ page }) => {
  await navigation.navigateToLoginPage();

  await expect(page).toHaveURL("/auth/login");
});

test("Navigate to Register Page", async ({ page }) => {
  await navigation.navigateToRegisterPage();

  await expect(page).toHaveURL("/auth/register");
});

test("Navigate to From Layouts Page", async ({ page }) => {
  await navigation.navigateToFormLayoutsPage();
  await expect(page).toHaveURL("/pages/forms/layouts");
});

test("Navigate to Tables Page", async ({ page }) => {
  await navigation.navigationToTablesPage();
  await expect(page).toHaveURL("/pages/tables/smart-table");
});

test("Navigate to Drag and Drops Page", async ({ page }) => {
  await navigation.navigationToExtraDragDropPage();
  await expect(page).toHaveURL("/pages/extra-components/drag-drop");
});

test("Navigate to PDF Download Page", async ({ page }) => {
  await navigation.navigationToExtraPDFDownloadPage();
  await expect(page).toHaveURL("/pages/extra-components/pdf-download");
});
