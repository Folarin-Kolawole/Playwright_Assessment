const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const RegisterPage = require('../pages/RegisterPage');
const { generateUser } = require('../utils/fakerHelper');

test.describe('Authentication', () => {
  test('successful registration and login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const registerPage = new RegisterPage(page);
    const user = generateUser();

    await loginPage.goto();
    await loginPage.clickRegisterHere();

    await registerPage.register(user);
    await registerPage.verifyRegistrationSuccess();
    await registerPage.clickLoginAfterRegistration();

    await loginPage.verifyLoginPageLoaded();
    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(/dashboard|shop|client/);
  });
});