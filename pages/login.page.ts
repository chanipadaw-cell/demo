import { Page, expect } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async navigate() {

    await this.page.goto('/');
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');

  }

  async login(username: string, password: string) {

    const usernameInput = this.page.locator('#user-name');
    const passwordInput = this.page.locator('#password');
    const loginButton = this.page.locator('#login-button');

    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    await usernameInput.fill(username);
    await passwordInput.fill(password);

    await loginButton.click();

    await expect(this.page).toHaveURL(/inventory/);

  }
}
