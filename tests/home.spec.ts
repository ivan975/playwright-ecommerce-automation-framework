import { expect, test } from "@playwright/test";

test("Verify that the homepage loads successfully", async ({ page }) => {
  await page.goto("/");

  // Verify the page title
  await expect(page).toHaveTitle(/Automation Exercise/);

  //   verify url
  await expect(page).toHaveURL("https://automationexercise.com/");

  // Verify navigation is visible
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
});
