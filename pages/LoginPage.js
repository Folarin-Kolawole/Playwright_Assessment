const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.registerHereLink = page.getByText('Register here');
    this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
    this.passwordInput = page.getByRole('textbox', { name: 'enter your passsword' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  }

  async clickRegisterHere() {
    await this.registerHereLink.click();
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginPageLoaded() {
    await expect(this.loginButton).toBeVisible();
    await expect(this.emailInput).toBeVisible();
  }
}

module.exports = LoginPage;