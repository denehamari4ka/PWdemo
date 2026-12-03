import { test, expect } from "./fixtures";
import { DatepickerPage } from "../page-objects/datepicker";
import { getDayFromToday } from "../helpers/helpers";

test("Select Datepicker data", async ({ page, navigation }) => {
  const datepickerPage = new DatepickerPage(page);

  await navigation.navigationToDatapickerPage();
  await datepickerPage.commonDatePickerSelect();

  await expect(datepickerPage.commonDatepickerInput).toHaveValue("Dec 2, 2026");
});

test("Select Range Datapicker Data", async ({ page, navigation }) => {
  const datapickerPage = new DatepickerPage(page);

  await navigation.navigationToDatapickerPage();
  await datapickerPage.rangeDatePickerSelect();

  await expect(datapickerPage.rangeDatePickerInput).toHaveValue(
    "Nov 30, 2026 - Dec 1, 2026",
  );
});

test("Select Min Max Datepicker Data", async ({ page, navigation }) => {
  const datapickerPage = new DatepickerPage(page);

  await navigation.navigationToDatapickerPage();
  await datapickerPage.selectTodayData();

  await expect(datapickerPage.minMaxDatePickerInput).toHaveValue(
    new RegExp(`\\b${datapickerPage.today}\\b`),
  );
});

test("Can not Select Disabled value", async ({ page, navigation }) => {
  const datapickerPage = new DatepickerPage(page);

  await navigation.navigationToDatapickerPage();

  await datapickerPage.minMaxDatePickerDisabledSelect();

  const initialValue = await datapickerPage.minMaxDatePickerInput.inputValue();
  await datapickerPage.minMaxDatePickerDisabledValue.click({ force: true });
  await expect(datapickerPage.minMaxDatePickerInput).toHaveValue(initialValue);
});

// test("Select today data via loop", async ({}) => {
//   //   for (let i = -5; i <= 5; i++) {
//   //     console.log(i);
//   //   }
//   for (let i = -5; i <= 5; i++) {
//     console.log(`offset ${i} -> день ${getDayFromToday(i)}`);
//   }
// });

// test("Select every allowed day", async ({ page, navigation }) => {
//   const datapickerPage = new DatepickerPage(page);
//   await navigation.navigationToDatapickerPage();
//   await datapickerPage.minMaxDatePickerInput.click();

//   for (let i = -5; i <= 5; i++) {
//     await datapickerPage.selectDayByOffset(i);

//     const expected = new Date();
//     expected.setDate(expected.getDate() + i);
//     const expectedText = expected.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });

//     await expect(datapickerPage.minMaxDatePickerInput).toHaveValue(
//       expectedText,
//     );
//   }
// });

test("test", async ({ page, navigation }) => {
  const datapickerPage = new DatepickerPage(page);

  await navigation.navigationToDatapickerPage();

  await datapickerPage.minMaxDatePickerInput.click();
  console.log(await datapickerPage.prevMonthButton.count());
  console.log(await datapickerPage.nextMonthButton.count());
});
