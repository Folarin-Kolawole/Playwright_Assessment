const { expect } = require('@playwright/test');

class RegisterPage {
  constructor(page) {
    this.page = page;

    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'email@example.com' });
    this.phoneInput = page.getByRole('textbox', { name: 'enter your number' });
    this.maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
    this.occupationSelect = page.getByRole('combobox');
    this.passwordInput = page.getByRole('textbox', { name: 'Passsword' });
    this.confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password' });
    this.ageCheckbox = page.locator('input[type="checkbox"]');
    this.registerButton = page.getByRole('button', { name: 'Register' });

    this.successMessage = page.getByText('Account Created Successfully');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async fillRegistrationForm(user) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.phoneInput.fill(user.phone);
    await this.maleRadio.check();
    await this.occupationSelect.selectOption({ label: 'Engineer' });
    await this.passwordInput.fill(user.password);
    await this.confirmPasswordInput.fill(user.password);
    await this.ageCheckbox.check();
  }

  async submitRegistration() {
    await this.registerButton.click();
  }

  async register(user) {
    await this.fillRegistrationForm(user);
    await this.submitRegistration();
  }

  async verifyRegistrationSuccess() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async clickLoginAfterRegistration() {
    await this.loginButton.click();
  }
}

module.exports = RegisterPage;