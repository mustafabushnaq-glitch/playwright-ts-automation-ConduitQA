import { expect, type Locator, type Page } from '@playwright/test';

export class InvalidSignInPage {
// ===================locator=========================
readonly page: Page;
readonly userEmailInput: Locator;
readonly passwordInput: Locator;
readonly signInButton: Locator;
readonly expectedMessage: Locator;

// ===================variables=======================
readonly url: string = "https://demo.realworld.show/";
//===================constructor=====================
constructor(page: Page) {
 this.page = page;
 this.userEmailInput = page.getByPlaceholder('Email'); 
 this.passwordInput = page.getByPlaceholder('Password'); 
 this.signInButton = page.getByRole('button', { name: 'Sign in' });
 this.expectedMessage = page.getByText('credentials invalid');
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

async assertInvalidLogin() {
    await expect(this.expectedMessage).toBeVisible();
  }

}

