import { Page, expect } from '@playwright/test';

export class CheckoutPage {

  constructor(private page: Page) {}

  async fillCustomerInfo(first: string, last: string, zip: string) {

    await this.page.locator('#first-name').fill(first);
    await this.page.locator('#last-name').fill(last);
    await this.page.locator('#postal-code').fill(zip);

    await this.page.locator('#continue').click();

    await expect(this.page).toHaveURL(/checkout-step-two/);

  }

  async verifyPriceVisible() {

    await expect(this.page.locator('.summary_subtotal_label')).toBeVisible();
    await expect(this.page.locator('.summary_tax_label')).toBeVisible();
    await expect(this.page.locator('.summary_total_label')).toBeVisible();

  }

  async finishOrder() {

    await this.page.locator('#finish').click();

  }

  async verifyOrderComplete() {

    const confirmation = this.page.locator('.complete-header');

    await expect(confirmation).toBeVisible();
    await expect(confirmation).toHaveText('Thank you for your order!');

  }

}
