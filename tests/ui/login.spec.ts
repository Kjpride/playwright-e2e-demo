import { test, expect } from '../../fixtures/test';
import { PASSWORD, users } from '../../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user logs in and sees the product list @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user gets a clear error', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut, PASSWORD);
    await loginPage.expectError('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  const invalidCases = [
    { name: 'empty username', user: '', pass: PASSWORD, error: 'Username is required' },
    { name: 'empty password', user: users.standard, pass: '', error: 'Password is required' },
    { name: 'wrong password', user: users.standard, pass: 'wrong', error: 'Username and password do not match' },
  ];

  for (const c of invalidCases) {
    test(`shows validation error for ${c.name}`, async ({ loginPage }) => {
      await loginPage.login(c.user, c.pass);
      await loginPage.expectError(c.error);
    });
  }

  test('protected pages redirect to login when not authenticated', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
});
