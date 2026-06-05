const { test, chromium } = require('@playwright/test');

test('Browser Context example', async () => {

  // Launch browser
  const browser = await chromium.launch({  });

  // Create new context
  const context = await browser.newContext();

  // Create page
  const page = await context.newPage();

  // Open website
  await page.goto('https://playwright.dev/docs/intro');

  // Wait so you can see it
  await page.waitForTimeout(3000);

  // Close browser
  await browser.close();
});
