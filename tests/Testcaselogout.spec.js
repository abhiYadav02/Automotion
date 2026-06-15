import {test, expect} from '@playwright/test';
test('search product', async ({page}) => {
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveURL(/automationexercise\.com/);
    await page.click('a[href="/products"]');
    await page.fill('#search_product', 'Blue Top');
    await page.click('#submit_search');
    await expect(page.locator('.title')).toContainText('Searched Products');
    
});