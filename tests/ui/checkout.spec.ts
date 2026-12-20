import { test, expect } from '../../fixtures/test';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { customer } from '../../data/users';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, cartPage }) => {
    await loggedIn.addToCart('Sauce Labs Backpack');
    await loggedIn.addToCart('Sauce Labs Onesie');
    await loggedIn.openCart();
    await cartPage.checkout();
  });

  test('completes a purchase end to end @smoke', async ({ checkoutPage, page }) => {
    await checkoutPage.fillInformation(customer);
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('order summary math is correct (items + tax = total)', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation(customer);

    const prices = (await checkoutPage.itemPrices.allInnerTexts()).map(CheckoutPage.amount);
    const itemSum = prices.reduce((a, b) => a + b, 0);
    const subtotal = CheckoutPage.amount(await checkoutPage.subtotal.innerText());
    const tax = CheckoutPage.amount(await checkoutPage.tax.innerText());
    const total = CheckoutPage.amount(await checkoutPage.total.innerText());

    expect(subtotal).toBeCloseTo(itemSum, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const required = [
    { field: 'first name', data: { ...customer, firstName: '' }, error: 'First Name is required' },
    { field: 'last name', data: { ...customer, lastName: '' }, error: 'Last Name is required' },
    { field: 'postal code', data: { ...customer, postalCode: '' }, error: 'Postal Code is required' },
  ];

  for (const r of required) {
    test(`blocks checkout when ${r.field} is missing`, async ({ checkoutPage }) => {
      await checkoutPage.fillInformation(r.data);
      await expect(checkoutPage.error).toContainText(r.error);
    });
  }
});
