import {test, expect } from '@playwright/test';
test('Navigate', async ({ page }) => {
    await page.goto('http://automationexercise.com');
    await expect(page).toHaveTitle('Automation Exercise');
    await page.getByRole('link', {name: 'Signup / Login'}).click();
    await expect(page.getByRole('heading', {name: 'New User Signup!'})).toBeVisible();
    await page.locator('[data-qa="signup-name"]').fill('Avinash');
    await page.locator('[data-qa="signup-email"]').fill('aghjk1@gmail.com');
    //await page.locator('[data-qa="login-password"]').fill('Password@1234');
    await page.locator('[data-qa="signup-button"]').click();

    await expect(page.getByText('Enter Account Information')).toBeVisible();
});