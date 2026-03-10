import { Page, expect } from '@playwright/test';

export class CartPage {

  constructor(private page: Page) { }

  async verifyCartItems(count: number) {

    const items = this.page.locator('.cart_item');

    await expect(items).toHaveCount(count);

  }

  async verifyProductVisible(name: string) {

    const product = this.page.locator('.inventory_item_name', { hasText: name });

    await expect(product).toBeVisible();
    await expect(product).toHaveText(name);

  }

  async checkout() {

    const checkoutBtn = this.page.locator('#checkout');

    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click();

  }

}

