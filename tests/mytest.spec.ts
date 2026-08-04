import { test, expect } from '@playwright/test';

//simple website search function
test('Simple Test', async({page}) => {
    await page.goto('https://google.com');
    
    await page.locator('textarea[name="q"]').fill('Playwright');
    
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);
    
    const results = await page.locator('h3').allTextContents();
    await page.waitForTimeout(2000);
    
    expect(results.length).toBeGreaterThanOrEqual(0);
});
