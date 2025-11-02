import { type Locator, type Page, expect } from "@playwright/test";

export class getStartedPage {
  readonly page: Page;

  readonly getStartedButton: Locator;
  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;

    this.getStartedButton = page.getByRole("link", { name: "Get started" });
    this.header = page.getByRole("heading", { name: "Installation" });
  }

  async clickGetStartedBtn() {
    await this.getStartedButton.click();
  }
}

export default getStartedPage;
