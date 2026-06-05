import { test, expect } from '@playwright/test';

test('Fill DemoQA form using simple locators', async ({ page }) => {
  // Increase timeout for slow loading
  test.setTimeout(60000);

  // 1️⃣ Open DemoQA form
  await page.goto('https://demoqa.com/automation-practice-form', {
    waitUntil: 'domcontentloaded',
  });

  // 2️⃣ Remove bottom ad / banner (blocks clicking)
  await page.evaluate(() => {
    document.querySelector('#fixedban')?.remove();
  });

  // 3️⃣ Fill Name and Email
  await page.locator('#firstName').fill('Abhishek');
  await page.locator('#lastName').fill('Yadav');
  await page.locator('#userEmail').fill('ak145699@gmail.com');

  // 4️⃣ Select Gender (click label)
  await page.locator('label[for="gender-radio-1"]').click(); // Male

  // 5️⃣ Fill Mobile Number
  await page.locator('#userNumber').fill('9876543210');

  // 6️⃣ Set Date of Birth
  await page.locator('#dateOfBirthInput').click();
  await page.locator('.react-datepicker__year-select').selectOption('2002');
  await page.locator('.react-datepicker__month-select').selectOption('August');
  await page
    .locator('.react-datepicker__day--010:not(.react-datepicker__day--outside-month)')
    .click();

  // 7️⃣ Fill Subjects
  await page.locator('#subjectsInput').fill('Playwright');
  await page.keyboard.press('Enter');

  // 8️⃣ Fill Address
  await page.locator('#currentAddress').fill('Ahmedabad');

  // 9️⃣ Scroll to Submit Button and Click
  const submitBtn = page.locator('#submit');
  await submitBtn.scrollIntoViewIfNeeded();
  await submitBtn.click();

  // 🔟 Verify Modal appears
  await expect(page.locator('.modal-content')).toBeVisible();

  // 1️⃣1️⃣ Close Modal
  await page.getByRole('button', { name: 'Close' }).click();
});
