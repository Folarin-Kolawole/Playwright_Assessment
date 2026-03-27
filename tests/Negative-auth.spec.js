const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const RegisterPage = require('../pages/RegisterPage');
const { generateUser } = require('../utils/fakerHelper');

test.describe('Negative Authentication Scenarios', () => {

  test('invalid login credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login('invaliduser@test.com', 'wrongpassword');


    await expect(page.getByText('Incorrect email or password')).toBeVisible();
  });


  test('duplicate email registration', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const registerPage = new RegisterPage(page);

    const user = generateUser();

    // First registration
    await loginPage.goto();
    await loginPage.clickRegisterHere();

    await registerPage.register(user);
    await registerPage.verifyRegistrationSuccess();
    await registerPage.clickLoginAfterRegistration();

    // Try registering again with same email
    await loginPage.clickRegisterHere();
    await registerPage.register(user);

    
    await expect(page.getByText(/User already exisits with this Email Id!/i)).toBeVisible();
  });


  test('missing required fields on registration', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const registerPage = new RegisterPage(page);

    await loginPage.goto();
    await loginPage.clickRegisterHere();

    await registerPage.submitRegistration();


    await expect(page.getByText('First Name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Phone Number is required')).toBeVisible();
 
  });

});