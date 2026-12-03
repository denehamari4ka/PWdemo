import { Page, Locator } from "@playwright/test";

export class DatepickerPage {
  readonly page: Page;
  readonly commonDatepickerInput: Locator;
  readonly commonDatepickerValue: Locator;
  readonly rangeDatePickerInput: Locator;
  readonly rangeDatePickerValue1: Locator;
  readonly rangeDatePickerValue2: Locator;
  readonly minMaxDatePickerInput: Locator;
  readonly minMaxDatePickerValue: Locator;
  readonly minMaxDatePickerDisabledValue: Locator;
  readonly today = new Date().getDate();
  readonly nextMonthButton: Locator;
  readonly prevMonthButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.commonDatepickerInput = page.getByPlaceholder("Form Picker");
    this.commonDatepickerValue = page
      .locator(".day-cell:not(.bounding-month)")
      .getByText("2", { exact: true });
    this.rangeDatePickerInput = page.getByPlaceholder("Range Picker");
    this.rangeDatePickerValue1 = page
      .locator("nb-calendar-range-day-cell")
      .getByText("1", { exact: true })
      .first();
    this.rangeDatePickerValue2 = page
      .locator("nb-calendar-range-day-cell")
      .getByText("30", { exact: true })
      .first();
    this.minMaxDatePickerInput = page.getByPlaceholder("Min Max Picker");
    this.minMaxDatePickerValue = this.minMaxDatePickerValue = page.locator(
      ".day-cell:not(.disabled):not(.bounding-month)",
    );
    this.minMaxDatePickerDisabledValue = page
      .locator("nb-calendar-day-cell.disabled")
      .getByText("18", { exact: true })
      .first();
    this.prevMonthButton = page.locator(
      "nb-calendar-pageable-navigation button.prev-month",
    );
    this.nextMonthButton = page.locator(
      "nb-calendar-pageable-navigation button.next-month",
    );
  }

  async commonDatePickerSelect() {
    await this.commonDatepickerInput.click();
    await this.commonDatepickerValue.click();
  }

  async rangeDatePickerSelect() {
    await this.rangeDatePickerInput.click();
    await this.rangeDatePickerValue1.click();
    await this.rangeDatePickerValue2.click();
  }

  async selectTodayData() {
    await this.minMaxDatePickerInput.click();
    const today = new Date().getDate();
    await this.minMaxDatePickerValue
      .getByText(String(today), { exact: true })
      .click();
  }

  async minMaxDatePickerDisabledSelect() {
    await this.minMaxDatePickerInput.click();
    await this.minMaxDatePickerDisabledValue.click();
  }

  async selectDayByOffset(offset: number) {
    const today = new Date();
    const target = new Date();
    target.setDate(today.getDate() + offset);

    await this.minMaxDatePickerInput.click();

    if (target.getMonth() !== today.getMonth()) {
      if (offset > 0) {
        await this.nextMonthButton.click();
      } else {
        await this.prevMonthButton.click();
      }
    }

    await this.minMaxDatePickerValue
      .getByText(String(target.getDate()), { exact: true })
      .click();
  }
}
