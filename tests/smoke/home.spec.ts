import { expect, test } from "@playwright/test";
import { HomePage } from "../../src/pages/HomePage";

test("Verify that the homepage loads successfully", async ({ page }) => {
  const homePage = new HomePage(page);
});
