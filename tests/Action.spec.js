import {test, expect} from '@playwright/test';
test('action module', async ({page})=> {
    await page.goto('http://automationexercise.com');
    //verify that home page is visiblle successfully
    await expect(page).toHaveTitle('Automation Exercise');

    //Click on signup or login button 
    await page.getByRole('link', {name: 'Signup / Login'}).click();

    //veirfhy the new sign up is visible
    await expect(page.getByRole('heading', {name: 'New User Signup!'})).toBeVisible();
    //Enter  name and email address
    await page.locator('[data-qa="signup-name"]').fill('simak43524@gmail.com');
    await page.locator('[data-qa="signup-email"]').fill('Password@32323');

    //Click signup button
    await page.locator('[data-qa="signup-button"]').click();    


    
});