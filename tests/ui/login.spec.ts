import { test, expect } from '../../fixtures';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can sign in and reaches the product list', async ({ loginPage, inventoryPage, env }) => {
    await loginPage.login(env.users.standard.username, env.users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user is refused with a clear message', async ({ loginPage, env }) => {
    await loginPage.login(env.users.locked.username, env.users.locked.password);
    await loginPage.expectError('this user has been locked out');
  });

  test('wrong password is refused', async ({ loginPage, env }) => {
    await loginPage.login(env.users.standard.username, 'not-the-password');
    await loginPage.expectError('Username and password do not match');
  });

  test('empty username asks for a username', async ({ loginPage }) => {
    await loginPage.login('', 'anything');
    await loginPage.expectError('Username is required');
  });

  test('empty password asks for a password', async ({ loginPage, env }) => {
    await loginPage.login(env.users.standard.username, '');
    await loginPage.expectError('Password is required');
  });

  test('product pages are not reachable without signing in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(page).not.toHaveURL(/inventory\.html/);
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in");
  });
});
