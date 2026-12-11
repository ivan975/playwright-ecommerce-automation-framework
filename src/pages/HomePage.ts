import { expect, Page } from "@playwright/test";
import { BasePage } from "../pages/BasePage";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
  async verifyPageTitle() {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async verifyHomePageURL() {
    await expect(this.page).toHaveURL("/");
  }
}
