import { test, expect } from '../fixtures/base.fixture';

test('User can add product to his cart', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');

});

test('User can remove product from his cart', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');
    await productsPage.removeProductFromCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).not.toBeVisible();
});

test('User can add multiple products to his cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    await expect(productsPage.cartBadge).toHaveText('2');
    await productsPage.openCart();
    await expect(cartPage.getCartItems()).toHaveCount(2);
    await expect(cartPage.getCartItem('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.getCartItem('Sauce Labs Bike Light')).toBeVisible();
});

test('User can remove one item from cart when multiple items exist', async ({ testState, productsPage, cartPage }) => {
    await testState.withProducts(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await testState.goToCart();
    await cartPage.deleteItem('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');
    await expect(cartPage.getCartItems()).toHaveCount(1);
    await expect(cartPage.getCartItem('Sauce Labs Backpack')).not.toBeAttached();
    await expect(cartPage.getCartItem('Sauce Labs Bike Light')).toBeVisible();

});

test('User can remove last item and cart becomes empty', async ({ testState, cartPage, productsPage }) => {
    await testState.withProducts(['Sauce Labs Backpack']);
    await testState.goToCart();
    await cartPage.deleteItem('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).not.toBeVisible();
    await expect(cartPage.getCartItems()).toHaveCount(0);
    await expect(cartPage.getCartItem('Sauce Labs Backpack')).not.toBeAttached();

});
test('User can checkout in cart with one item', async ({ productsPage, cartPage, checkoutPage }) => {
    await productsPage.goto();
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toBeVisible();
    await expect(productsPage.cartBadge).toHaveText('1');
    await productsPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    await checkoutPage.continueToOverview();
    await expect(productsPage.page).toHaveURL(/.*checkout-step-two.html/);
});

test('checkout requires first name', async ({ checkoutPage, testState }) => {
    await testState.withProducts(['Sauce Labs Backpack']);
    await testState.goToCart();
    await testState.goToCheckout();
    await checkoutPage.fillFirstName('');
    await checkoutPage.fillLastName('Doe');
    await checkoutPage.fillPostalCode('12345');
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: First Name is required');
    await expect(checkoutPage.page).not.toHaveURL(/.*checkout-step-two.html/);
});

test('checkout requires last name', async ({ checkoutPage, testState }) => {
     await testState.withProducts(['Sauce Labs Backpack']);
    await testState.goToCart();
    await testState.goToCheckout();
    await checkoutPage.fillFirstName('John');
    await checkoutPage.fillLastName('');
    await checkoutPage.fillPostalCode('12345');
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: Last Name is required');
    await expect(checkoutPage.page).not.toHaveURL(/.*checkout-step-two.html/);
});

test('checkout requires postal code', async ({ testState, checkoutPage }) => {
    await testState.withProducts(['Sauce Labs Backpack']);
    await testState.goToCart();
    await testState.goToCheckout();
    await checkoutPage.fillFirstName('John');
    await checkoutPage.fillLastName('Doe');
    await checkoutPage.fillPostalCode('');
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
    await expect(checkoutPage.page).not.toHaveURL(/.*checkout-step-two.html/);
});

test('user can complete checkout successfully', async ({ productsPage, cartPage, checkoutPage, checkoutOverviewPage , testState}) => {
    const selectedProductNames = ['Sauce Labs Bike Light', 'Sauce Labs Backpack'];
    await testState.withProducts(selectedProductNames);
    await testState.goToCart();
    await testState.goToCheckout();
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.page).toHaveURL(/.*checkout-step-two.html/);
    const productNames = await checkoutOverviewPage.getAllItemNames();
    expect(productNames).toEqual(expect.arrayContaining(selectedProductNames));
    expect(productNames).toHaveLength(selectedProductNames.length);
    await expect(checkoutOverviewPage.getCartItems()).toHaveCount(2);
    await checkoutOverviewPage.finishCheckout();
    await expect(checkoutOverviewPage.page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutOverviewPage.completeHeader).toHaveText('Thank you for your order!');
});
