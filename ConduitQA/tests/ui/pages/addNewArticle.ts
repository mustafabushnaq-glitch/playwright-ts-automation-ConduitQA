import { expect, type Locator, type Page } from '@playwright/test';


export class AddNewArticlePage {
  // ===================locator=========================
  readonly page: Page;
  readonly newArticle: Locator;
  readonly articleTitleInput: Locator;
  readonly articleAboutInput: Locator;
  readonly articleInput: Locator;
  readonly articleTagsInput: Locator;
  readonly publishArticleButton: Locator;

  // ===================variables=======================

  // ===================constructor=====================
  constructor(page: Page) {
    this.page = page;
    this.newArticle = page.getByText(' New Article ');
    this.articleTitleInput = page.getByPlaceholder('Article Title');
    this.articleAboutInput = page.getByPlaceholder("What's this article about?");
    this.articleInput = page.getByPlaceholder('Write your article (in markdown)');
    this.articleTagsInput = page.getByPlaceholder('Enter tags');
    this.publishArticleButton = page.getByRole('button', { name: 'Publish Article' });
  }

  // ===================methods=========================
  // -------------------action--------------------------
async navigateToAddNewArticlePage() {
    await this.newArticle.click();
  }
  async fillAddNewArticleForm(title: string, about: string, article: string, tags: string) {
    await this.articleTitleInput.fill(title);
    await this.articleAboutInput.fill(about);
    await this.articleInput.fill(article);
    await this.articleTagsInput.fill(tags);
    await this.publishArticleButton.click();
  }

  // -------------------assertion-----------------------
  async assertSuccessfulAddNewArticle(title: string, article: string, tags: string, username: string) {
    await expect(this.page.locator("div[class='container'] h1")).toContainText(title);
    await expect(this.page.locator("div[class='col-md-12'] div p")).toContainText(article);
    await expect(this.page.locator(".tag-default.tag-pill.tag-outline")).toContainText(tags);
    await expect(this.page.locator(`(//a[@class='author'][normalize-space()='${username}'])[1]`)).toBeVisible();
    await expect(this.page.locator("//div[@class='container']//button[@class='btn btn-sm btn-outline-danger'][normalize-space()='Delete Article']")).toBeVisible();
  }
}