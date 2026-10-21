import { test, expect } from '../../fixtures';

test.describe('Inventory', () => {
  test('shows six products', async ({ signedIn }) => {
    await expect(signedIn.items).toHaveCount(6);
  });

  test('sorts by name A to Z and Z to A', async ({ signedIn }) => {
    await signedIn.sortBy('az');
    const az = [...(await signedIn.names())].sort();
    await expect.poll(() => signedIn.names()).toEqual(az);

    await signedIn.sortBy('za');
    await expect.poll(() => signedIn.names()).toEqual([...az].reverse());
  });

  test('sorts by price low to high and high to low', async ({ signedIn }) => {
    await signedIn.sortBy('lohi');
    const low = [...(await signedIn.prices())].sort((a, b) => a - b);
    await expect.poll(() => signedIn.prices()).toEqual(low);

    await signedIn.sortBy('hilo');
    await expect.poll(() => signedIn.prices()).toEqual([...low].reverse());
  });

  test('cart badge counts items added and removed', async ({ signedIn }) => {
    await expect(signedIn.cartBadge).toHaveCount(0);

    await signedIn.addToCart('Sauce Labs Backpack');
    await signedIn.addToCart('Sauce Labs Bike Light');
    await expect(signedIn.cartBadge).toHaveText('2');

    await signedIn.removeFromCart('Sauce Labs Backpack');
    await expect(signedIn.cartBadge).toHaveText('1');
  });
});
