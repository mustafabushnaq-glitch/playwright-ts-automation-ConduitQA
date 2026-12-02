import { expect, type Locator, type Page } from '@playwright/test';

export class SignUpPage {
  // ===================locator=========================
  readonly page: Page;
  readonly userEmailInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;

  // ===================variables=======================
  readonly url: string = 'https://demo.realworld.show/';

  // ===================constructor=====================
  constructor(page: Page) {
    this.page = page;
    this.userEmailInput = page.getByPlaceholder('Email');
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
  }

  // ===================methods=========================
  // -------------------action--------------------------
  async navigateToSignUpPage() {
    await this.page.goto(this.url);
    await this.page.getByText('Sign up').click();
  }

  async fillSignUpForm(email: string, password: string, username: string) {
    await this.userEmailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.usernameInput.fill(username);
    await this.signUpButton.click();
  }

  // -------------------assertion-----------------------
  async assertSuccessfulSignUp(username: string) {
    await expect(this.page.locator(`//a[normalize-space()='${username}']`)).toBeVisible();
  }
}