import { test, expect } from '../../fixtures';

const shipping = { firstName: 'Ada', lastName: 'Lovelace', postalCode: '22030' };

test.describe('Cart and checkout', () => {
  test('items added on the product page appear in the cart', async ({ signedIn, cartPage }) => {
    await signedIn.addToCart('Sauce Labs Backpack');
    await signedIn.addToCart('Sauce Labs Onesie');
    await signedIn.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItems(['Sauce Labs Backpack', 'Sauce Labs Onesie']);
  });

  test('a user can buy one item end to end', async ({ signedIn, cartPage, checkoutPage }) => {
    await signedIn.addToCart('Sauce Labs Backpack');
    await signedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillShipping(shipping);

    // $29.99 item price plus 8% tax; the page shows the total it will charge
    await expect(checkoutPage.total).toContainText('$32.39');

    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout needs a first name', async ({ signedIn, cartPage, checkoutPage }) => {
    await signedIn.addToCart('Sauce Labs Backpack');
    await signedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillShipping({ ...shipping, firstName: '' });

    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('checkout needs a postal code', async ({ signedIn, cartPage, checkoutPage }) => {
    await signedIn.addToCart('Sauce Labs Backpack');
    await signedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillShipping({ ...shipping, postalCode: '' });

    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
