import { test, expect } from '@playwright/test';

test('Login User with correct email and password', async ({ page }) => {

// 1. Navigate to URL
await page.goto('https://automationexercise.com');

// 2. Verify home page is visible successfully
await expect(page).toHaveTitle(/Automation Exercise/);

// 3. Click on 'Signup / Login' button
await page.getByRole('link', { name: 'Signup / Login' }).click();

// 4. Verify 'Login to your account' is visible
await expect(
page.getByRole('heading', { name: 'Login to your account' })
).toBeVisible();

// 5. Enter correct email address and password
await page.locator('[data-qa="login-email"]').fill('[simak4532@gmail.com](mailto:simak4532@gmail.com)');
await page.locator('[data-qa="login-password"]').fill('Password@1234');

// 6. Click 'login' button
await page.locator('[data-qa="login-button"]').click();

// 7. Verify that 'Logged in as username' is visible
/* await expect(page.getByText('Logged in as')).toBeVisible();

// 8. Click 'Delete Account' button
await page.getByRole('link', { name: 'Delete Account' }).click();

// 9. Verify that 'ACCOUNT DELETED!' is visible
await expect(page.getByText('Account Deleted!')).toBeVisible(); */

});
