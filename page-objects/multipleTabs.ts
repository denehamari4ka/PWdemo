import { Page, Locator } from "@playwright/test";

export class FooterPage {
  readonly page: Page;
  readonly footerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.footerLink = page
      .locator("nb-layout-footer")
      .getByRole("link", { name: "Bondar Academy" });
  }

  async openFooterLink(): Promise<Page> {
    const newPagePromise = this.page.waitForEvent("popup");
    await this.footerLink.click();
    return await newPagePromise;
  }
}
