import { Page, Locator, FrameLocator } from "@playwright/test";

export class ModalAndOverlaysPage {
  readonly page: Page;
  readonly openDialogWithComponentButton: Locator;
  readonly dialogWithComponent: Locator;
  readonly dialogWithComponentTitle: Locator;
  readonly dialogWithComponentButton: Locator;
  readonly openWithDelay3ComponentButton: Locator;
  readonly dialogWithDelay3Component: Locator;
  readonly dialogWithDelay3ComponentTitle: Locator;
  readonly dialogWithDelay3ComponentButton: Locator;
  readonly iFrame: FrameLocator;
  readonly iFrameDialog: Locator;
  readonly iFrameDialogButton: Locator;
  readonly iFrameDialogDismissButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openDialogWithComponentButton = page.getByRole("button", {
      name: "Open Dialog with component",
    });
    this.dialogWithComponent = page.locator("nb-dialog-container").first();
    this.dialogWithComponentButton = page.getByRole("button", {
      name: "Dismiss Dialog",
    });
    this.dialogWithComponentTitle = page.getByText(
      "This is a title passed to the dialog component",
    );
    this.openWithDelay3ComponentButton = page.getByRole("button", {
      name: "Open with delay 3 seconds",
    });
    this.dialogWithDelay3Component = page.locator("nb-dialog-container");
    this.dialogWithDelay3ComponentTitle = page.getByText("Friendly reminder");
    this.dialogWithDelay3ComponentButton = page.getByRole("button", {
      name: "OK",
    });
    this.iFrame = page.frameLocator("[data-cy='esc-close-iframe']");
    this.iFrameDialogButton = this.iFrame.getByRole("button", {
      name: "Open Dialog with esc close",
    });
    this.iFrameDialogDismissButton = page.getByRole("button", {
      name: "Dismiss Dialog",
    });
    this.iFrameDialog = this.page.locator("nb-dialog-container");
  }

  async openDialogWithComponent() {
    await this.openDialogWithComponentButton.first().click();
  }
  async closeDialogWithComponent() {
    await this.dialogWithComponentButton.click();
  }

  async opendialogWithDelay3Vomponent() {
    await this.openWithDelay3ComponentButton.click();
  }
  async closedialogWithDelay3Vomponent() {
    await this.dialogWithDelay3ComponentButton.click();
  }
  async openIframeDialog() {
    await this.iFrameDialogButton.click();
  }
  async closeIframeDialog() {
    await this.iFrameDialogButton.click();
    await this.iFrameDialogDismissButton.click();
  }
}
