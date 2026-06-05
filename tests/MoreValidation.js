require("@playwright/test").test.describe("More Validation", () => {

  test("Check for element visibility", async ({ page }) => {
    await page.goto("https://playwright.dev/docs/intro");
    const element = page.locator("text=Get Started");
    await element.waitFor({ state: "visible" });
  });

  test("Check for element enabled state", async ({ page }) => {
    await page.goto("https://playwright.dev/docs/intro");
    const element = page.locator("text=Get Started");
    await element.waitFor({ state: "enabled" });
  })});