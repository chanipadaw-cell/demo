import { Page, expect } from '@playwright/test';

export class InventoryPage {

  constructor(private page: Page) { }

  async verifyInventoryPageLoaded() {

    const title = this.page.locator('.title');

    await expect(title).toBeVisible();
    await expect(title).toHaveText('Products');

  }

  async addBackpackToCart() {

    const btn = this.page.locator('#add-to-cart-sauce-labs-backpack');

    await expect(btn).toBeVisible();
    await btn.click();

  }

  async addBikeLightToCart() {

    const btn = this.page.locator('#add-to-cart-sauce-labs-bike-light');

    await expect(btn).toBeVisible();
    await btn.click();

  }

  async verifyCartBadge(count: string) {

    const badge = this.page.locator('.shopping_cart_badge');

    await expect(badge).toBeVisible();
    await expect(badge).toHaveText(count);

  }

  async goToCart() {

    const cart = this.page.locator('.shopping_cart_link');

    await expect(cart).toBeVisible();
    await cart.click();

  }

  async logout() {

    await this.page.locator('#react-burger-menu-btn').click();

    const logoutBtn = this.page.locator('#logout_sidebar_link');

    await expect(logoutBtn).toBeVisible();
    await logoutBtn.click();

    await expect(this.page).toHaveURL('https://www.saucedemo.com/');

  }

}
