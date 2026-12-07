const { test, expect } = require('@playwright/test');
const users = require('../test-data/users');
const { login } = require('../helpers/login');

test('User can log in with standard credentials', async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/inventory.html/);
});