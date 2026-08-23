import { test, expect } from "@playwright/test";
import { egarURLS } from "../commen.ts/urls";
import { SELECTORS } from "../commen.ts/00-global";
test.describe("login page test cases", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(egarURLS.base);
  });
  test("test logo bouttn", async ({ page }) => {
    await expect(page.locator(SELECTORS.logo)).toBeVisible();
    await page.locator(SELECTORS.logo).click();
    await expect(page).toHaveURL(egarURLS.base);
  });

  test('تيست ظهور ونقر عناصر دروب داون "عن مركون"', async ({ page }) => {
    const dropdownTrigger = page.locator('div:text-is("عن مركون")');
    await dropdownTrigger.click();

    // ---------- الخطوة الثانية: نتأكد إن القائمة نفسها ظهرت ----------
    // القائمة ليها role="menu" دي علامة مميزة جداً
    const menuContainer = page.locator('[role="menu"]');
    await expect(menuContainer).toBeVisible();

    // ---------- الخطوة الثالثة: نتيست العناصر التلاتة جوه القائمة ----------

    // 1. عنصر "اعرف عننا"
    // const option1 = menuContainer.getByText("اعرف عننا", { exact: true });
    // await expect(option1).toBeVisible();
    //  await option1.click();
    //    await page.goBack();

    // نفتح القائمة تاني عشان العنصر التاني (لأن القفلت بعد الضغط)
    await dropdownTrigger.click();
    await expect(menuContainer).toBeVisible(); // استنى تظهر تاني

    // 2. عنصر "الأسئلة الشائعة"
    const option2 = menuContainer.getByText("الأسئلة الشائعة", { exact: true });
    await expect(option2).toBeVisible();
    // await option2.click();
    // await page.goBack();

    // نفتح القائمة تالت مرة
    await dropdownTrigger.click();
    await expect(menuContainer).toBeVisible();

    // 3. عنصر "كـن شريكاً"
    const option3 = menuContainer.getByText("كـن شريكاً", { exact: true });
    await expect(option3).toBeVisible();
    // await option3.click();
  });
  test("about us", async ({ page }) => {
    const dropdownTrigger = page.locator('div:text-is("عن مركون")');
    // await page.pause();
    await dropdownTrigger.click();

    // ---------- الخطوة الثانية: نتأكد إن القائمة نفسها ظهرت ----------
    // القائمة ليها role="menu" دي علامة مميزة جداً
    const menuContainer = page.locator('[role="menu"]');
    const option1 = menuContainer.getByText("اعرف عننا", { exact: true });
    await expect(option1).toBeVisible();
    await option1.click();
    await expect(page).toHaveURL(egarURLS.aboutus);
  });
});
