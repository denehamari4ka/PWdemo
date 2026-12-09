import { test, expect } from "@playwright/test";
import { FooterPage } from "../page-objects/multipleTabs";

test("Open Bondar link on footer", async ({ page }) => {
  const footerPage = new FooterPage(page);

  await page.goto("/");
  const newPage = await footerPage.openFooterLink();

  await expect(newPage).toHaveURL(/bondaracademy\.com/);
});
