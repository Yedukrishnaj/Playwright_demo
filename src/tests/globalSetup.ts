import { Browser, chromium, expect, Page, FullConfig } from "@playwright/test";
import { Context } from "vm";

async function globalSetup(config: FullConfig) {
  const browser: Browser = await chromium.launch({ headless: true });
  const context: Context = await browser.newContext();
  const page: Page = await context.newPage();

  //Logging in and Saving Auth into a json file
  await page.goto(process.env.baseURL!);

  //edit from here
  // await page
  //   .locator("form")
  //   .filter({ hasText: "Login" })
  //   .getByPlaceholder("Email Address")
  //   .fill(process.env.Email!);
  // await page
  //   .getByRole("textbox", { name: "Password" })
  //   .fill(process.env.PASSword!);
  // await page.getByRole("button", { name: "Consent" }).click();
  // await page.getByRole("button", { name: "Login" }).click();
  // await expect(page.getByRole("link", { name: " Logout" })).toBeVisible({
  //   timeout: 30000,
  // });

  //to here

  await page.context().storageState({ path: "./auth.json" });
  await browser.close();
}

export default globalSetup;
