const { test, expect } = require('@playwright/test');
const users = require('../test-data/users');
const { login } = require('../helpers/login');

test('User can log in with standard credentials', async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/inventory.html/);
});

test('Inventory page displays products', async ({ page }) => {
    await login(page);

    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
});

test('User can add and remove product from cart', async ({ page }) => {
    await login(page);

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(1);

    await page.locator('#remove-sauce-labs-backpack').click();

    await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('Products can be sorted by price low to high', async ({ page }) => {
    await login(page);

    await page.locator('.product_sort_container').selectOption('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    const numericPrices = prices.map(price => Number(price.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
});

test('Login displays error for invalid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');
});