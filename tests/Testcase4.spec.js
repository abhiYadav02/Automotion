import { test, expect } from '@playwright/test';

test('Subscription functionality', async ({ page }) => {
  await page.goto('https://automationexercise.com');

  await expect(page).toHaveURL(/automationexercise\.com/);

  await page.locator('footer').scrollIntoViewIfNeeded();

  await expect(
    page.getByText('Subscription', { exact: false })
  ).toBeVisible();

  await page.locator('#susbscribe_email').fill('akrt456@gmail.com');

  await page.locator('#subscribe').click();

  await expect(
    page.getByText('You have been successfully subscribed!')
  ).toBeVisible();
});