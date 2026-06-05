const { test, expect } = require('@playwright/test');

test('Simple multi element locator example', async ({ page }) => {

  // 1. Open a very simple static page
  await page.goto('https://www.w3schools.com/html/html_lists.asp');

  // 2. Locator that finds MANY list items
  const items = page.locator('ul li');

  // 3. Wait for page content
  await items.first().waitFor();

  // 4. Count total elements
  const count = await items.count();
  console.log('Total list items:', count);

  // 5. Get text of all elements
  const allItemsText = await items.allTextContents();
  console.log(allItemsText);

  // 6. Small assertion (just to pass test)
  expect(count).toBeGreaterThan(0);

});
