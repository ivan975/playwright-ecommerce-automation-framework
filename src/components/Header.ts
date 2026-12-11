import { Page, expect, Locator } from "@playwright/test";

export class Header {
  private readonly page: Page;
  private readonly homeLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = this.page.getByRole("link", { name: "Home" });
  }

  async verifyHomeLinkIsVisible() {
    await expect(this.homeLink).toBeVisible();
  }
}
