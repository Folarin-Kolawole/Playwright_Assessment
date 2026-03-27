const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;

    this.minPriceInput = page.getByRole('textbox', { name: 'Min Price' });
    this.maxPriceInput = page.getByRole('textbox', { name: 'Max Price' });
    this.searchInput = page.getByRole('textbox', { name: 'search' });

    this.productDetailAddToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    this.cartButton = page.locator('button[routerlink="/dashboard/cart"]');
    this.homeButton = page.locator('button[routerlink="/dashboard/"]');
  }

  async applyPriceFilter(min, max) {
    await this.minPriceInput.fill(String(min));
    await this.maxPriceInput.fill(String(max));
    await this.maxPriceInput.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async clearPriceFilter() {
    await this.minPriceInput.click();
    await this.minPriceInput.press('Control+A');
    await this.minPriceInput.press('Backspace');

    await this.maxPriceInput.click();
    await this.maxPriceInput.press('Control+A');
    await this.maxPriceInput.press('Backspace');
    await this.maxPriceInput.press('Enter');

    await expect(this.minPriceInput).toHaveValue('');
    await expect(this.maxPriceInput).toHaveValue('');
    await this.page.waitForLoadState('networkidle');
  }

  async searchProduct(searchText) {
    await this.searchInput.click();
    await this.searchInput.press('Control+A');
    await this.searchInput.press('Backspace');
    await this.searchInput.fill(searchText);
    await this.searchInput.press('Enter');

    await expect(this.searchInput).toHaveValue(searchText);
    await this.page.waitForLoadState('networkidle');
  }

  async clearSearch() {
    await this.searchInput.click();
    await this.searchInput.press('Control+A');
    await this.searchInput.press('Backspace');
    await this.searchInput.press('Enter');

    await expect(this.searchInput).toHaveValue('');
    await this.page.waitForLoadState('networkidle');
  }

  getProductCard(productName) {
    const escaped = productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page.locator('.card').filter({
      has: this.page.getByRole('heading', {
        name: new RegExp(`^${escaped}$`, 'i'),
      }),
    });
  }

  async verifyProductVisible(productName) {
    await expect(this.getProductCard(productName).first()).toBeVisible();
  }

  async addProductToCartByName(productName) {
    const card = this.getProductCard(productName).first();
    await expect(card).toBeVisible();
    await card.getByRole('button', { name: /add to cart/i }).click();
  }

  async openProductDetailsByName(productName) {
    const card = this.getProductCard(productName).first();
    await expect(card).toBeVisible();
    await card.getByRole('button', { name: 'View' }).click();
  }

  async addToCartFromDetails() {
    await this.productDetailAddToCartButton.click();
  }

  async goBackToProducts() {
    await this.homeButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openCart() {
    await this.cartButton.click();
  }
}

module.exports = ProductsPage;