import { Page, expect } from "@playwright/test";

export class Header {
  private readonly homeLink;

  constructor(private readonly page: Page) {
    this.homeLink = this.page.getByRole("link", { name: "Home" });
  }

  async verifyHomeLinkIsVisible() {
    await expect(this.homeLink).toBeVisible();
  }
}
