import { test, expect } from '@playwright/test';

test('Register User', async ({ page }) => {

  // Navigate to website
  await page.goto('https://automationexercise.com/');

  // Verify home page
  await expect(page).toHaveTitle(/Automation Exercise/);

  // Click Signup / Login
  await page.getByRole('link', { name: 'Signup / Login' }).click();

  // Verify New User Signup
  await expect(page.getByText('New User Signup!')).toBeVisible();

  // Enter name and email
  const email = `abhi${Date.now()}@gmail.com`;

  await page.locator('[data-qa="signup-name"]').fill('Avinash');
  await page.locator('[data-qa="signup-email"]').fill('ak3345@gmail.com');

  // Click Signup
  await page.locator('[data-qa="signup-button"]').click();

  // Verify ENTER ACCOUNT INFORMATION
  await expect(page.getByText('Enter Account Information')).toBeVisible();

  // Fill account details
  await page.locator('#id_gender1').check();
  await page.locator('#password').fill('Password123');

  await page.locator('#days').selectOption('10');
  await page.locator('#months').selectOption('5');
  await page.locator('#years').selectOption('1998');

  // Checkboxes
  await page.locator('#newsletter').check();
  await page.locator('#optin').check();

  // Address Information
  await page.locator('#first_name').fill('Abhishek');
  await page.locator('#last_name').fill('Yadav');
  await page.locator('#company').fill('ABC Pvt Ltd');
  await page.locator('#address1').fill('Ahmedabad');
  await page.locator('#address2').fill('Gujarat');

  await page.locator('#country').selectOption('India');

  await page.locator('#state').fill('Gujarat');
  await page.locator('#city').fill('Ahmedabad');
  await page.locator('#zipcode').fill('380001');
  await page.locator('#mobile_number').fill('9876543210');

  // Create Account
  await page.locator('[data-qa="create-account"]').click();

  // Verify Account Created
  await expect(page.getByText('Account Created!')).toBeVisible();

  // Continue
  await page.locator('[data-qa="continue-button"]').click();

  // Verify Logged in as username
  await expect(page.getByText('Logged in as')).toBeVisible();

  // Delete Account
  await page.getByRole('link', { name: 'Delete Account' }).click();

  // Verify Account Deleted
  await expect(page.getByText('Account Deleted!')).toBeVisible();
 await page.waitForTimeout(2000); // Wait for 2 seconds

  // Continue
  await page.locator('[data-qa="continue-button"]').click();
});