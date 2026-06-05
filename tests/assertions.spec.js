const { test, expect } = require('@playwright/test');

test('Instagram Login Page Assertions', async ({ page }) => {

  // Open Instagram login page
  await page.goto('https://www.instagram.com/accounts/login/?hl=en');

  // -----------------------------
  // URL Assertion
  // -----------------------------
  await expect(page).toHaveURL(/instagram.com\/accounts\/login/);

  // -----------------------------
  // Title Assertion
  // -----------------------------
  await expect(page).toHaveTitle(/Instagram/);

  // -----------------------------
  // Text Assertion
  // -----------------------------
  const loginText = page.locator('text=Log in');
  await expect(loginText).toContainText('Log');

  // -----------------------------
  // Visibility Assertion
  // -----------------------------
  const usernameField = page.locator('input[name="username"]');
  await expect(usernameField).toBeVisible();

  const passwordField = page.locator('input[name="password"]');
  await expect(passwordField).toBeVisible();

  // -----------------------------
  // Attribute Assertion
  // -----------------------------
  await expect(usernameField).toHaveAttribute('type', 'text');
  await expect(passwordField).toHaveAttribute('type', 'password');

  // -----------------------------
  // Enabled / Disabled Assertion
  // -----------------------------
  const loginButton = page.locator('button[type="submit"]');
  await expect(loginButton).toBeDisabled(); // disabled before entering data

  // -----------------------------
  // Count Assertion
  // -----------------------------
  await expect(page.locator('input')).toHaveCount(2); // username + password

  // -----------------------------
  // Soft Assertion
  // -----------------------------
  await expect.soft(page).toHaveTitle('Wrong Title');

});
