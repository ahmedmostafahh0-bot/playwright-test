import { test, expect } from "@playwright/test";

test("open login page", async ({ page }) => {
  await page.goto("https://admin-stg.markoontest.online/auth/jwt/sign-in");
  await page.locator("[name='phone' ]").fill("01023239809");
  await page.locator("[name='password']").fill("12345678912");
  await page.locator('button[type="submit"]').click();
  await page.getByLabel("Please enter OTP character 1").fill("123456");
  await expect(page).toHaveURL(
    "https://admin-stg.markoontest.online/dashboard",
  );
  await page.locator('[aria-label="المنتجـات"]').click();
  await page.locator("text=المنتجـات").nth(1).click();
  await page.locator('button:has-text("خردة جديدة")').click();
  await expect(page).toHaveURL(
    "https://admin-stg.markoontest.online/dashboard/products/create",
  );
  await page
    .locator('input[type="file"]')
    .first()
    .setInputFiles([
      "images/imge1.jpg",
      "images/imge2.webp",
      "images/imge3.webp",
    ]);
  await expect(page.getByAltText("imge1.jpg")).toBeVisible({
    timeout: 60000,
  });

  await expect(page.getByAltText("imge2.webp")).toBeVisible({
    timeout: 60000,
  });

  await expect(page.getByAltText("imge3.webp")).toBeVisible({
    timeout: 60000,
  });
  await page
    .locator('[placeholder="اكتب اسم المنتج... *"]')
    .fill("منتج أوتوميشن 1");
  await page.locator('button:has(svg path[d*="M5.23"])').click();
  await expect(
    page.locator("h5", { hasText: "اختر الشركة والموقع" }),
  ).toBeVisible();
});
