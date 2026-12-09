import { test, expect } from "./fixtures";
import { LoginPage } from "../page-objects/loginPage";
import { faker } from "@faker-js/faker";
import { invalidLogins, blockedLogins } from "../test-data/loginData";

test("Login with valid data", async ({ page, navigation }) => {
  const loginPage = new LoginPage(page);

  const ramdomEmail = faker.internet.email({ provider: "test.com" });

  await navigation.navigateToLoginPage();
  await loginPage.login(ramdomEmail, "test123");

  await expect(page).toHaveURL("/pages/iot-dashboard");
});

test("Click on Register link", async ({ page, navigation }) => {
  const loginPage = new LoginPage(page);

  await navigation.navigateToLoginPage();
  await loginPage.openRegisterPageFromLogin();

  await expect(page).toHaveURL("/auth/register");
});

test("Login with empty data", async ({ page, navigation }) => {
  const loginPage = new LoginPage(page);
  await navigation.navigateToLoginPage();

  await expect(loginPage.loginbutton).toBeDisabled();
});

test("Email is required error message shows", async ({ page, navigation }) => {
  const loginPage = new LoginPage(page);
  await navigation.navigateToLoginPage();
  await loginPage.emailIsRequired();

  await expect(loginPage.emailIsRequiredError).toBeVisible();
  await expect(loginPage.emailIsRequiredError).toHaveText("Email is required!");
});

test("Email should be the real one", async ({ page, navigation }) => {
  const loginPage = new LoginPage(page);
  await navigation.navigateToLoginPage();
  await loginPage.emailShouldBeTheRealOne("test");

  await expect(loginPage.invalidEmail).toBeVisible();
  await expect(loginPage.invalidEmail).toHaveText(
    "Email should be the real one!",
  );
});

for (const data of blockedLogins) {
  test(`${data.id} Login button disabled: ${data.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto("/auth/login");

    await loginPage.fillCredentials(data.email, data.password);

    await expect(loginPage.loginbutton).toBeDisabled();
  });
}
