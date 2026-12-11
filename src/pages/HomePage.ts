import { expect, Locator, Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly homeLink: Locator;
  readonly productLink: Locator;
  readonly cartLink: Locator;
  readonly authLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.getByRole("link", { name: "Home" });
    this.productLink = page.getByRole("link", { name: "Products" });
    this.cartLink = page.getByRole("link", { name: "Cart" });
    this.authLink = page.getByRole("link", { name: "Signup / Login" });
  }
  async openApplication() {
    await this.page.goto("/");
  }
  async verifyHomePageTitle() {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }
  async verifyHomePageLoading() {
    await expect(this.page).toHaveURL("https://automationexercise.com/");
    await expect(this.homeLink).toBeVisible();
  }
}
