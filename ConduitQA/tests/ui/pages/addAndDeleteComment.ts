import { expect, type Locator, type Page } from '@playwright/test';


export class AddAndDeleteCommentPage{
  // ===================locator=========================
  readonly page: Page;
  readonly homeLink: Locator;
    readonly commentSection: Locator;
  readonly writeCommentInput: Locator;
  readonly postCommentButton: Locator;
  readonly myCommentText: Locator;
  readonly deleteCommentButton: Locator;

  

  // ===================constructor=====================
  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.getByText('Home');
    this.commentSection = page.locator("app-article-preview").first();
    this.writeCommentInput = page.getByPlaceholder('Write a comment...');
    this.postCommentButton = page.getByRole('button', { name: 'Post Comment' });
    this.myCommentText = page.locator('.card-text').first();
    this.deleteCommentButton = page.locator('.mod-options').nth(0);
  }

  // ===================methods=========================
  // -------------------action--------------------------
   async navigateToHomePage() {
    await this.homeLink.click();
  }
  async addComment(comment: string) {
    await this.commentSection.click();
    await this.writeCommentInput.fill(comment);
    await this.postCommentButton.click();
    await this.page.waitForTimeout(1000);
  }

  async deleteComment() {
    await this.deleteCommentButton.click();
    await this.page.reload();
  }

  // -------------------assertion-----------------------
    async assertCommentAdded(comment: string) {
    await expect(this.myCommentText).toHaveText(comment);
  }

    async assertCommentDeleted(comment: string) {
    await expect(this.myCommentText).not.toBeVisible();
    }
}