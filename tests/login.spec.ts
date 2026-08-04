import { test, expect, Locator } from '@playwright/test';

//Demo website login function
test('Login Test', async({ page }) => {

await page.goto('https://www.saucedemo.com');

const username: Locator = page.locator('#user-name');
const password: Locator = page.locator('#password');
const loginButton: Locator = page.locator("#login-button");
const title:Locator = page.locator('.title');

await username.fill('standard_user');
await password.fill('secret_sauce');
await loginButton.click();

//Assertion
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
await expect(title).toHaveText('Products');
});