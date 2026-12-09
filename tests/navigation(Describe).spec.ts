import { test, expect } from "@playwright/test";
import { NavigationPage } from "../page-objects/navigationPage";

test.describe("Navigation", { tag: "@navigation" }, () => {
  let navigation: NavigationPage;

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    navigation = new NavigationPage(page);
  });

  test.describe("Auth", { tag: "@smoke" }, () => {
    test("TC-001 Navigate to Login Page", async ({ page }) => {
      await navigation.navigateToLoginPage();

      await expect(page).toHaveURL("/auth/login");
    });

    test("TC-002 Navigate to Register Page", async ({ page }) => {
      await navigation.navigateToRegisterPage();

      await expect(page).toHaveURL("/auth/register");
    });
  });

  test.describe("Forms and Tables", { tag: "@smoke" }, () => {
    test("Navigate to From Layouts Page", async ({ page }) => {
      await navigation.navigateToFormLayoutsPage();
      await expect(page).toHaveURL("/pages/forms/layouts");
    });

    test("Navigate to Tables Page", async ({ page }) => {
      await navigation.navigationToTablesPage();
      await expect(page).toHaveURL("/pages/tables/smart-table");
    });
  });

  test.describe("Extra Components", { tag: "@smoke" }, () => {
    test("Navigate to Drag and Drops Page", async ({ page }) => {
      await navigation.navigationToExtraDragDropPage();
      await expect(page).toHaveURL("/pages/extra-components/drag-drop");
    });

    test("Navigate to PDF Download Page", async ({ page }) => {
      await navigation.navigationToExtraPDFDownloadPage();
      await expect(page).toHaveURL("/pages/extra-components/pdf-download");
    });
  });
});
