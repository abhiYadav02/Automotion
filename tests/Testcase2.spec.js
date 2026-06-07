import {test, expect} from '@playwright/test';
test('Testcase2', async ({page}) => {

    //For login page
    await page.goto('https://automationexercise.com');

    // 3. Verify home page is visible successfully
    await expect(page).toHaveTitle(/Automation Exercise/);
    // 4. Click on 'Signup / Login' button
    await page.waitForTimeout(2000);
    await page.locator('a[href="/login"]').click();

    // Verify 'Login to your account' is visible
       // 5. Verify 'Login to your account' is visible
    await expect(page.locator('h2:has-text("Login to your account")')).toBeVisible();

    // 6. Enter correct email address and password
    await page.locator('input[data-qa="login-email"]').fill('ak3345@gmail.com');
    await page.locator('input[data-qa="login-password"]').fill('Password123');
    // 7. Click 'login' button
    await page.locator('button[data-qa="login-button"]').click();

    //user name is visible
        await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();

    // 9. Click 'Delete Account' button
    await page.locator('a[href="/delete_account"]').click();

    // 10. Verify that 'ACCOUNT DELETED!' is visible
    await expect(page.locator('h2[data-qa="account-deleted"]')).toHaveText('ACCOUNT DELETED!');



});