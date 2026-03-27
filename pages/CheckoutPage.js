const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.checkoutButton = page.getByRole('button', { name: /checkout/i });

    this.cardNumberInput = page.getByRole('textbox').first();
    this.expiryMonthSelect = page.getByRole('combobox').first();
    this.expiryYearSelect = page.getByRole('combobox').nth(1);
    this.cvvInput = page.getByRole('textbox').nth(1);
    this.cardNameInput = page.getByRole('textbox').nth(2);

    this.countryInput = page.getByRole('textbox', { name: 'Select Country' });
    this.placeOrderButton = this.page.locator('.action__submit');

    this.successHeading = page.getByRole('heading', { name: 'Thankyou for the order.' });
    this.downloadOrderButton = page.getByRole('button', {
      name: /Click To Download Order Details in CSV/i,
    });
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async fillPaymentDetails(payment) {
    await this.cardNumberInput.click();
    await this.cardNumberInput.press('Control+A');
    await this.cardNumberInput.press('Backspace');
    await this.cardNumberInput.fill(payment.cardNumber);

    await this.expiryMonthSelect.selectOption(payment.expMonth);
    await this.expiryYearSelect.selectOption(payment.expYear);

    await this.cvvInput.fill(payment.cvv);
    await this.cardNameInput.fill(payment.cardName);
  }

  async selectCountry(countryName = 'Nigeria') {
    await this.countryInput.click();
    await this.countryInput.press('Control+A');
    await this.countryInput.press('Backspace');

    await this.countryInput.type('Nig', { delay: 120 });
    await this.page.waitForTimeout(800);

    const countryOption = this.page.locator('.ta-results button').filter({
      hasText: countryName,
    });

    await expect(countryOption.first()).toBeVisible();
    await countryOption.first().click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async verifyOrderSuccess() {
    await expect(this.successHeading).toBeVisible();
  }

  async clickDownloadOrderCsv() {
    await expect(this.downloadOrderButton).toBeVisible();
    await this.downloadOrderButton.click();
  }
}

module.exports = CheckoutPage;