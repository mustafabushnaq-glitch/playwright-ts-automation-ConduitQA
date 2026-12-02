import { expect, type Locator, type Page } from '@playwright/test';

export class SignInPage {
  // ===================locator=========================
  readonly page: Page;
  readonly userEmailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  // ===================variables=======================
  readonly url: string = 'https://demo.realworld.show/';

  // ===================constructor=====================
  constructor(page: Page) {
    this.page = page;
    this.userEmailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
  }

  // ===================methods=========================
  // -------------------action--------------------------
  async navigateToSignInPage() {
    await this.page.goto(this.url);
    await this.page.getByText('Sign in').click();
  }

  async fillSignInForm(email: string, password: string) {
    await this.userEmailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  // -------------------assertion-----------------------
  async assertSuccessfulSignIn(username: string) {
    await expect(this.page.locator(`//a[normalize-space()='${username}']`)).toBeVisible();
  }
}