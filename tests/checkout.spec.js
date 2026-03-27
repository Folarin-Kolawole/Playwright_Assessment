const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const env = require('../utils/env');

test.describe('Checkout and Order Confirmation', () => {
  test('complete checkout, confirm order success, and trigger csv download action', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(env.existingEmail, env.loginPassword);

    // Add ZARA
    await productsPage.applyPriceFilter(env.priceFilter.min, env.priceFilter.max);
    await productsPage.searchProduct('ZAR');
    await productsPage.verifyProductVisible(env.items[0].name);
    await productsPage.addProductToCartByName(env.items[0].name);
    await productsPage.clearSearch();

    // Add ADIDAS
    await productsPage.searchProduct('ADI');
    await productsPage.verifyProductVisible(env.items[1].name);
    await productsPage.addProductToCartByName(env.items[1].name);
    await productsPage.clearSearch();

    // Add iPhone
    await productsPage.clearSearch();
    await productsPage.clearPriceFilter();
    await productsPage.applyPriceFilter(50000, 60000);
    await productsPage.verifyProductVisible(env.item3);
    await productsPage.addProductToCartByName(env.item3);

    // Cart actions
    await productsPage.openCart();
    await cartPage.verifyMultipleProductsInCart([
      env.items[0].name,
      env.items[1].name,
      env.item3,
    ]);

    await cartPage.removeProductFromCart(env.deleteItem);
    await cartPage.verifyProductNotInCart(env.deleteItem);

    await cartPage.verifyMultipleProductsInCart([
      env.items[0].name,
      env.item3,
    ]);

    // Checkout
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillPaymentDetails(env.payment);
    await checkoutPage.selectCountry(env.payment.country);
    await checkoutPage.placeOrder();
    await checkoutPage.verifyOrderSuccess();

    // CSV button interaction
    await checkoutPage.clickDownloadOrderCsv();
  });
});