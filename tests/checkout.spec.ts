import { test } from '@playwright/test';

import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

import { testUser, customerInfo } from '../fixtures/test-data';

test('User can complete purchase flow', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.navigate();
  await loginPage.login(testUser.username, testUser.password);

  await inventoryPage.verifyInventoryPageLoaded();

  await inventoryPage.addBackpackToCart();
  await inventoryPage.addBikeLightToCart();

  await inventoryPage.verifyCartBadge('2');

  await inventoryPage.goToCart();

  await cartPage.verifyCartItems(2);
  await cartPage.verifyProductVisible('Sauce Labs Backpack');

  await cartPage.checkout();

  await checkoutPage.fillCustomerInfo(
    customerInfo.firstName,
    customerInfo.lastName,
    customerInfo.postalCode
  );

  await checkoutPage.verifyPriceVisible();

  await checkoutPage.finishOrder();
  await checkoutPage.verifyOrderComplete();

  await inventoryPage.logout();

});
