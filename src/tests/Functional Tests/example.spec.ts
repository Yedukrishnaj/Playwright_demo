import { test } from "../../Fixtures/fixtures";
import { expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto(process.env.baseURL!, { timeout: 10000 });
  await page.waitForTimeout(5000);
});

test("has title", async ({ page }) => {
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ GetStartedPage }) => {
  // Click the get started link.
  await GetStartedPage.clickGetStartedBtn();

  // Expects page to have a heading with the name of Installation.
  await expect(GetStartedPage.header).toBeVisible();
});
