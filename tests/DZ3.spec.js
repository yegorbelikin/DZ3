import { test, expect } from "@playwright/test";
const { email, pass } = require("../user");

test("successful authorization", async ({ page }) => {
  await page.goto("https://netology.ru/?modal=sign_in");
  await page.click("text=Войти по почте");
  await page.click('[placeholder="Email"]');
  await page.fill('[placeholder="Email"]', email);
  await page.click('[placeholder="Пароль"]');
  await page.fill('[placeholder="Пароль"]', pass);
  await page.click('[data-testid="login-submit-btn"]');
  await expect(
    page.locator('[data-testid="profile-programs-content"]'),
    "Моё обучение"
  ).toBeVisible({ timeout: 15_000 });
});

test("unsuccessful authorization", async ({ page }) => {
  await page.goto("https://netology.ru/?modal=sign_in");
  await page.click("text=Войти по почте");
  await page.click('[placeholder="Email"]');
  await page.fill('[placeholder="Email"]', email);
  await page.click('[placeholder="Пароль"]');
  await page.fill('[placeholder="Пароль"]', "1234");
  await page.click('[data-testid="login-submit-btn"]');
  await expect(page.locator('[data-testid="login-error-hint"]')).toBeVisible();
});
