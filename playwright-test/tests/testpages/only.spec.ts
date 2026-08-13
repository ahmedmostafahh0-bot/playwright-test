import { test, expect } from "@playwright/test";
import { egarURLS } from "../commen.ts/urls";
import { dataTest } from "../commen.ts/00-global.spec";

test.describe("footer page test cases", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(egarURLS.login);
  });
  test("phone number label is visible and phone input accepts value", async ({
    page,
  }) => {
    await expect(page.getByText("رقم الهاتف", { exact: true })).toBeVisible();
    const phoneInput = page.locator(dataTest.loginPage.phoneInput);
    await expect(phoneInput).toBeVisible();
    await phoneInput.fill(dataTest.loginPage.phoneNumber);
    await page.locator(dataTest.loginPage.loginButton).nth(1).click();
    await expect(
      page.getByRole("heading", { name: dataTest.otpPage.heading }),
    ).toBeVisible();
    await expect(page.getByText(dataTest.otpPage.otpMessage)).toBeVisible();
    const otpInput = page.locator(dataTest.otpPage.otpInput);
    await expect(otpInput).toBeVisible();
    await otpInput.fill(dataTest.otpPage.otpCode);
    await page.locator(dataTest.otpPage.submitButton).click();
    await expect(page).toHaveURL(egarURLS.base);
  });

  test(" phone number is dont havve an account", async ({ page }) => {
    const phoneInput = page.locator(dataTest.loginPage.phoneInput);
    await expect(phoneInput).toBeVisible();
    await phoneInput.fill(dataTest.loginPage.phoneNumberNot);
    await page.locator(dataTest.loginPage.loginButton).nth(1).click();
    await expect(
      page.getByText(/خطأ|غير صحيح|غير مسجل|رقم الهاتف|التحقق/),
    ).toBeVisible();
  });

  test("wrong egyptian phone number ", async ({ page }) => {
    await expect(page.getByText("رقم الهاتف", { exact: true })).toBeVisible();

    const phoneInput = page.getByPlaceholder("XXX XXX XXX XX");
    await expect(phoneInput).toBeVisible();
    await phoneInput.fill("123456789");

    await page.getByRole("button", { name: "تسجيل الدخول" }).nth(1).click();

    await expect(page.getByText("رقم الهاتف غير صحيح")).toBeVisible();
  });

  test("create new account paragraph is visible and navigates to signup", async ({
    page,
  }) => {
    await expect(page.getByText("ليس لدي حساب بالمنصة").first()).toBeVisible();
    await expect(
      page.getByText("إنشاء حساب جديد", { exact: true }).first(),
    ).toBeVisible();

    await page.getByText("إنشاء حساب جديد", { exact: true }).first().click();

    await expect(page).toHaveURL(egarURLS.signup);
  });
});
