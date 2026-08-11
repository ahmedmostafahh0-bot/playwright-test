import { test, expect } from "@playwright/test";

const LOGIN_URL = "https://stg.markoontest.online/saudi-ar/login";
const HOME_URL = "https://stg.markoontest.online/saudi-ar";
const SIGNUP_URL = "https://stg.markoontest.online/saudi-ar/signup";

test.describe("Login page tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
  });

  test("home link is visible and redirects to saudi home page", async ({
    page,
  }) => {
    const homeLink = page.locator('a[href="/saudi-ar"]', {
      hasText: "الصفحة الرئيسية",
    });

    await expect(homeLink).toBeVisible();
    await homeLink.click();

    await expect(page).toHaveURL(HOME_URL);
  });

  test("marketplace link is visible and redirects to products page", async ({
    page,
  }) => {
    const marketLink = page.locator('a[href="/saudi-ar/products"]', {
      hasText: "ســوق السكراب",
    });

    await expect(marketLink).toBeVisible();
    await marketLink.click();

    await expect(page).toHaveURL(
      "https://stg.markoontest.online/saudi-ar/products",
    );
  });

  test("contact link is visible and redirects to contact page", async ({
    page,
  }) => {
    const contactLink = page.locator('a[href="/saudi-ar/contact-us"]', {
      hasText: "تواصل معنا",
    });

    await expect(contactLink).toBeVisible();
    await contactLink.click();

    await expect(page).toHaveURL(
      "https://stg.markoontest.online/saudi-ar/contact-us",
    );
  });

  test("about markoon element is visible and clickable", async ({ page }) => {
    const aboutMarkoon = page.getByText("عن مركون", { exact: true });
    const clickedAboutMarkoon = aboutMarkoon;
    const aboutUsItem = page.getByText("اعرف عننا", { exact: true }).first();
    const faqItem = page.getByText("الأسئلة الشائعة", { exact: true }).first();
    const partnerItem = page.getByText("كـن شريكاً", { exact: true }).first();

    await expect(aboutMarkoon).toBeVisible();
    await clickedAboutMarkoon.click();

    await expect(aboutUsItem).toBeVisible();
    await expect(faqItem).toBeVisible();
    await expect(partnerItem).toBeVisible();
  });
  test("about is good", async ({ page }) => {
    const aboutMarkoon = page.getByText("عن مركون", { exact: true });
    const aboutUsItem = page.getByText("اعرف عننا", { exact: true }).first();

    await expect(aboutUsItem).toBeVisible();
    await aboutUsItem.click();

    await expect(page).toHaveURL(
      "https://stg.markoontest.online/saudi-ar/about",
    );
  });
  test("faq item redirects to faq page", async ({ page }) => {
    const aboutMarkoon = page.getByText("عن مركون", { exact: true });
    const faqItem = page.getByText("الأسئلة الشائعة", { exact: true }).first();
    await faqItem.click();
    await expect(page).toHaveURL(
      "https://stg.markoontest.online/saudi-ar/faqs",
    );
  });
  test("about us item redirects to about page", async ({ page }) => {
    const aboutUsItem = page.getByText("اعرف عننا", { exact: true }).first();
    await aboutUsItem.click();
    await expect(page).toHaveURL(
      "https://stg.markoontest.online/saudi-ar/about",
    );
  });

  test("login page shows create account link", async ({ page }) => {
    const registerText = page.locator("p", {
      hasText: "ليس عندي حساب بالمنصة",
    });

    await expect(registerText).toBeVisible();
    await expect(
      registerText.locator("span", { hasText: "إنشاء حساب جديد" }),
    ).toBeVisible();
  });

  test("create account link navigates to signup page", async ({ page }) => {
    await page.locator("span", { hasText: "إنشاء حساب جديد" }).click();
    await page.getByText("مشتري", { exact: true }).click();
    await page.getByRole("button", { name: "التالي" }).click();

    await expect(page).toHaveURL(SIGNUP_URL);
    await expect(
      page.locator("div.flex.flex-col.items-center.w-full.gap-6"),
    ).toBeVisible();
    await expect(page.getByText("حمّل تطبيق مركون").first()).toBeVisible();
  });

  test("open login page", async ({ page }) => {
    await page.locator("[name='phone' ]").fill("555555555");
    await page
      .locator('button[type="submit"]')
      .filter({ hasText: "تسجيل الدخول" })
      .click();
    await page.locator("[name='code']").fill("1234");
    await page.getByRole("button", { name: "إرسال" }).click();

    await expect(page).toHaveURL(HOME_URL);
  });

  test("invalid login the phone not exists", async ({ page }) => {
    await page.locator("[name='phone' ]").fill("567987789");
    await page
      .locator('button[type="submit"]')
      .filter({ hasText: "تسجيل الدخول" })
      .click();

    await expect(page.getByText("رقم الجوال غير موجود")).toBeVisible();
  });
});
