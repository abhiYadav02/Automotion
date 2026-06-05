const { test, expect } = require('@playwright/test');

test('All Playwright Locators Example', async ({ page }) => {

  // Open website
  await page.goto('https://demoqa.com/text-box');

  // ------------------------------------------------
  // 1️⃣ CSS LOCATOR
  // ------------------------------------------------
  const fullName = page.locator('#userName');
  await expect(fullName).toBeVisible();

  // ------------------------------------------------
  // 2️⃣ XPATH LOCATOR
  // ------------------------------------------------
  const emailXpath = page.locator('//input[@id="userEmail"]');
  await expect(emailXpath).toBeVisible();

  // ------------------------------------------------
  // 3️⃣ TEXT LOCATOR
  // ------------------------------------------------
  const heading = page.locator('text=Text Box');
  await expect(heading).toBeVisible();

  // ------------------------------------------------
  // 4️⃣ ROLE-BASED LOCATOR
  // ------------------------------------------------
  const submitBtn = page.getByRole('button', { name: 'Submit' });
  await expect(submitBtn).toBeEnabled();

  // ------------------------------------------------
  // 5️⃣ PLACEHOLDER LOCATOR
  // ------------------------------------------------
  const emailPlaceholder = page.getByPlaceholder('name@example.com');
  await expect(emailPlaceholder).toBeVisible();

  // ------------------------------------------------
  // 6️⃣ LABEL LOCATOR
  // ------------------------------------------------
  const currentAddress = page.getByLabel('Current Address');
  await expect(currentAddress).toBeVisible();

  // ------------------------------------------------
  // 7️⃣ TEST ID LOCATOR
  // (DemoQA uses id as test id concept)
  // ------------------------------------------------
  const submitByTestId = page.locator('#submit');
  await expect(submitByTestId).toBeVisible();

  // ------------------------------------------------
  // 8️⃣ CHAINED LOCATOR
  // ------------------------------------------------
  const formButton = page.locator('form').locator('button');
  await expect(formButton).toBeVisible();

  // ------------------------------------------------
  // 9️⃣ MULTIPLE ELEMENT LOCATOR
  // ------------------------------------------------
  const inputs = page.locator('input');
  await expect(inputs).toHaveCount(2);

  // ------------------------------------------------
  // 🔟 first(), last(), nth()
  // ------------------------------------------------
  await inputs.first().fill('First Input');
  await inputs.nth(1).fill('second@email.com');
  await inputs.last().fill('last@email.com'); // same as nth(1)

  // ------------------------------------------------
  // 1️⃣1️⃣ count()
  // ------------------------------------------------
  const inputCount = await inputs.count();
  console.log('Input count:', inputCount);

  // ------------------------------------------------
  // 1️⃣2️⃣ allTextContents()
  // ------------------------------------------------
  const labelsText = await page.locator('label').allTextContents();
  console.log(labelsText);

  // ------------------------------------------------
  // 1️⃣3️⃣ filter() with has
  // ------------------------------------------------
  const divWithButton = page.locator('div').filter({
    has: page.locator('button')
  });
  await expect(divWithButton.first()).toBeVisible();

  // ------------------------------------------------
  // 1️⃣4️⃣ STRICT MODE (Explanation)
  // ------------------------------------------------
  // page.locator('input').fill('test'); ❌ ERROR (multiple elements)
  // FIX:
  await page.locator('input').first().fill('Strict mode fixed');

});
