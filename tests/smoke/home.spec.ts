import { test } from "@playwright/test";
import { HomePage } from "../../src/pages/HomePage";
import { Header } from "../../src/components/Header";

test.describe("Homepage Smoke Tests", () => {
  test("Verify homepage loads successfully", async ({ page }) => {
    const homePage = new HomePage(page);
    const header = new Header(page);

    await homePage.navigateTo();
    await homePage.verifyPageTitle();
    await homePage.verifyHomePageURL();
    await header.verifyHomeLinkIsVisible();
  });
});
