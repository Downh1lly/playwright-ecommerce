import { test, expect } from '../fixtures/base.fixture';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

test('User logs in successfully with valid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(loginPage.page).toHaveURL(/.*inventory\.html/);

});

test('User sees error message with invalid credentials', async ({ loginPage }) => {
    
    await loginPage.open();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

});
