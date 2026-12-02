import {  type Page } from '@playwright/test';
import { SignInPage } from './signInPage';
import { SignUpPage } from './singUpPage';
import { AddNewArticlePage } from './addNewArticle';
import { AddAndDeleteCommentPage } from './addAndDeleteComment';
import { UpdateSettingsPage } from './updateSettings';
import { InvalidSignInPage } from './invalidSingIn';
import { FavoriteUnfavoritePage } from './favoriteUnfavoite';

export class POManager {

  private readonly page: Page;
  private readonly signInPage: SignInPage;
  private readonly signUpPage: SignUpPage;
  private readonly addNewArticlePage: AddNewArticlePage;
  private readonly addAndDeleteCommentPage: AddAndDeleteCommentPage;
  private readonly updateSettingsPage: UpdateSettingsPage;
  private readonly invalidSignInPage: InvalidSignInPage;
  private readonly favoriteUnfavoritePage: FavoriteUnfavoritePage;

 

  // ===================constructor=====================
  constructor(page: Page) {
    this.page = page;
    this.signInPage = new SignInPage(this.page);
    this.signUpPage = new SignUpPage(this.page);
    this.addNewArticlePage = new AddNewArticlePage(this.page);
    this.addAndDeleteCommentPage = new AddAndDeleteCommentPage(this.page);
    this.updateSettingsPage = new UpdateSettingsPage(this.page);
    this.invalidSignInPage = new InvalidSignInPage(this.page);
    this.favoriteUnfavoritePage = new FavoriteUnfavoritePage(this.page);
  }

  // ===================methods=========================
    getSignInPage() {
        return this.signInPage;
    }

    getSignUpPage() {
        return this.signUpPage;
    }   
  
    getAddNewArticlePage() {
        return this.addNewArticlePage;
    }
    getAddAndDeleteCommentPage() {
        return this.addAndDeleteCommentPage;
    }

    getUpdateSettingsPage() {
        return this.updateSettingsPage;
    }

    getInvalidSignInPage() {
        return this.invalidSignInPage;
    }
    getFavoriteUnfavoritePage() {
        return this.favoriteUnfavoritePage;
    }
}