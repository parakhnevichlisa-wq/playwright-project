const users = require('../test-data/users');

async function login(page, user = users.standard) {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Password').fill(user.password);

    await page.getByRole('button', { name: 'Login' }).click();
}

module.exports = { login };