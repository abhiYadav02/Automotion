import { test, expect } from '@playwright/test';

test('contact us', async ({ page }) => {
    await page.goto('https://automationexercise.com');

    // Verify home page
    await expect(page).toHaveURL(/automationexercise\.com/);

    // Contact Us
    await page.click('a[href="/contact_us"]');
    await expect(page).toHaveURL(/contact_us/);

    // Verify GET IN TOUCH
    await expect(
        page.locator('.title.text-center').filter({ hasText: 'Get In Touch' })
    ).toBeVisible();

    // Fill form
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john.doe@example.com');
    await page.fill('input[name="subject"]', 'Test Subject');
    await page.fill('textarea[name="message"]', 'Test Message');

    // Upload file
    await page.setInputFiles(
        'input[name="upload_file"]',
        'C:/Users/ak146/Documents/testfile.txt' // change to your file path
    );

    // Handle alert
    const dialogPromise = page.waitForEvent('dialog');

    // Submit form
    await page.click('input[data-qa="submit-button"]');

    // Click OK on alert
    const dialog = await dialogPromise;
    console.log(dialog.message());
    await dialog.accept();

    // Verify success message
    await expect(page.locator('.status'))
        .toContainText('Success! Your details have been submitted successfully.');

    // Home button
    await page.click('a[href="/"]');

    // Verify home page
    await expect(page).toHaveURL(/automationexercise\.com/);
});