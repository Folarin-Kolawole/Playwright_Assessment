const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductPage');
const env = require('../utils/env');

test.describe('Product Discovery and Add to Cart', () => {
  test('add three products to cart using supported app behaviors', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(env.existingEmail, env.loginPassword);

    // ZARA
    await productsPage.applyPriceFilter(env.priceFilter.min, env.priceFilter.max);
    await productsPage.searchProduct('ZAR');
    await productsPage.verifyProductVisible(env.items[0].name);
    await productsPage.openProductDetailsByName(env.items[0].name);
    await productsPage.addToCartFromDetails();
    await productsPage.goBackToProducts();
    await productsPage.clearSearch();

    // ADIDAS
    await productsPage.searchProduct('ADI');
    await productsPage.verifyProductVisible(env.items[1].name);
    await productsPage.addProductToCartByName(env.items[1].name);
    await productsPage.clearSearch();

    // IPHONE
    await productsPage.clearSearch();
    await productsPage.clearPriceFilter();
    await productsPage.applyPriceFilter(50000, 60000);
    await productsPage.verifyProductVisible(env.item3);
    await productsPage.addProductToCartByName(env.item3);

    await productsPage.openCart();
  });
});