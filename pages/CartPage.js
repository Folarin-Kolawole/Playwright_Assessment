const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: /checkout/i });
  }

  getCartRow(productName) {
    const escaped = productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.page.locator('li').filter({
      has: this.page.getByRole('heading', {
        name: new RegExp(`^${escaped}$`, 'i'),
      }),
    });
  }

  async verifyProductInCart(productName) {
    await expect(this.getCartRow(productName).first()).toBeVisible();
  }

  async verifyMultipleProductsInCart(productNames) {
    for (const productName of productNames) {
      await this.verifyProductInCart(productName);
    }
  }

  async removeProductFromCart(productName) {
    const productRow = this.getCartRow(productName).first();
    await expect(productRow).toBeVisible();

    const buttons = productRow.getByRole('button');
    await expect(buttons.nth(1)).toBeVisible();
    await buttons.nth(1).click();
  }

  async verifyProductNotInCart(productName) {
    await expect(this.getCartRow(productName)).toHaveCount(0);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;