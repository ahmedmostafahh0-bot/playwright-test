// tests/comment.ts/try.spec.ts
import { test, expect } from "@playwright/test";
import { egarURLS } from "./urls";
import { SELECTORS } from "./allloctrers.spec";
test.describe("login page test cases", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(egarURLS.login);
  });
  test("test logo bouttn", async ({ page }) => {
    await expect(page.locator(SELECTORS.logo)).toBeVisible();
    await page.locator(SELECTORS.logo).click();
    await expect(page).toHaveURL(egarURLS.base);
  });
  test("test the home page boutton", async ({ page }) => {
    await expect(page.locator(SELECTORS.menu.homeLink)).toBeVisible();
    await page.locator(SELECTORS.menu.homeLink).click();
    await expect(page).toHaveURL(egarURLS.base);
  });
  test("test the market page button", async ({ page }) => {
    await expect(page.locator(SELECTORS.menu.marketLink)).toBeVisible();
    await page.locator(SELECTORS.menu.marketLink).click();
    await expect(page).toHaveURL(egarURLS.products);
  });
  test("test the contact page button", async ({ page }) => {
    await expect(page.locator(SELECTORS.menu.contactLink)).toBeVisible();
    await page.locator(SELECTORS.menu.contactLink).click();
    await expect(page).toHaveURL(egarURLS.contact);
  });
  test("test the about dropdown", async ({ page }) => {
    await expect(
      page.locator(SELECTORS.menu.aboutDropdownTrigger),
    ).toBeVisible();
    await page.locator(SELECTORS.menu.aboutDropdownTrigger).click();
    await expect(
      page.locator('div:has-text("اعرف عننا")').first(),
    ).toBeVisible();
    await expect(
      page.locator('div:has-text("الأسئلة الشائعة")').first(),
    ).toBeVisible();
    await expect(
      page.locator('div:has-text("كـن شريكاً")').first(),
    ).toBeVisible();
  });
  test("test the about us dropdown link navigates to about us page", async ({
    page,
  }) => {
    await page.locator(SELECTORS.menu.aboutDropdownTrigger).click();
    await page
      .locator(
        'div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("اعرف عننا")',
      )
      .first()
      .click();
    await expect(page).toHaveURL(egarURLS.aboutus);
  });
  test("test the common ask dropdown link navigates to faq page", async ({
    page,
  }) => {
    await page.locator(SELECTORS.menu.aboutDropdownTrigger).click();
    await page
      .locator(
        'div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("الأسئلة الشائعة")',
      )
      .first()
      .click();
    await expect(page).toHaveURL(egarURLS.commenask);
  });
  test("test the partner dropdown link navigates to partnership page", async ({
    page,
  }) => {
    await page.locator(SELECTORS.menu.aboutDropdownTrigger).click();
    await page
      .locator(
        'div[role="menu"][aria-orientation="vertical"][data-state="open"] div:has-text("كـن شريكاً")',
      )
      .first()
      .click();
    await expect(page).toHaveURL(egarURLS.bepartner);
  });
  test("footer logo is visible", async ({ page }) => {
    await expect(page.locator(SELECTORS.footer.footerLogo)).toBeVisible();
  });
  test("copyright is visible", async ({ page }) => {
    await expect(
      page.getByText("© جميع الحقوق محفوظة 2026 مركون").first(),
    ).toBeVisible();
  });
  test("facebook footer link is visible and navigates", async ({
    page,
    context,
  }) => {
    await expect(page.locator(SELECTORS.footer.facebookIcon)).toBeVisible();
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      page.locator(SELECTORS.footer.facebookIcon).first().click(),
    ]);
    await expect(newPage).toHaveURL(egarURLS.facebook);
  });
  test("instagram footer link is visible and navigates", async ({
    page,
    context,
  }) => {
    await expect(page.locator(SELECTORS.footer.instagramIcon)).toBeVisible();
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      page.locator(SELECTORS.footer.instagramIcon).first().click(),
    ]);
    await expect(newPage).toHaveURL(egarURLS.instagram);
  });
  test("linkedin footer link navigates", async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      page.locator(SELECTORS.footer.linkedInIcon).first().click(),
    ]);
    await expect(newPage).toHaveURL(egarURLS.linkedIn);
  });

  test("create account text is visible and navigates to signup", async ({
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
