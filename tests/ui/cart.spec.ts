import { test, expect } from '../../fixtures/test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Shopping cart', () => {
  test('badge counts items as they are added and removed @smoke', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();

    await loggedIn.addToCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.addToCart(BIKE_LIGHT);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart(BACKPACK);
    await expect(loggedIn.cartBadge).toHaveText('1');
  });

  test('cart keeps the selected products', async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart(BACKPACK);
    await loggedIn.addToCart(BIKE_LIGHT);
    await loggedIn.openCart();

    expect(await cartPage.itemNames()).toEqual([BACKPACK, BIKE_LIGHT]);
  });

  test('cart content survives a page reload', async ({ loggedIn, page }) => {
    await loggedIn.addToCart(BACKPACK);
    await page.reload();
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
