import { Expect, type Page , type Locator, expect } from "@playwright/test";
import jsonData from '../../../testData/tsetUser.json';


export class FavoriteUnfavoritePage {
    // ===================locator=========================
    readonly page: Page;
    readonly homePagebutton: Locator;
    readonly articlePreviewLink: Locator;
    readonly favoriteButton: Locator;
    
    readonly usernameButton: Locator;
    readonly favoritedTab: Locator;
        readonly articlePreviewLink2: Locator;


   // =======================constructor=====================
    constructor(page: Page) {
        this.page = page;
        this.homePagebutton = page.getByText('Home');
        this.articlePreviewLink = page.locator('a.preview-link').first();
        this.favoriteButton = page.locator('app-article-preview button:has(i.ion-heart)').first();
       this.usernameButton = page.getByText(`${jsonData.username}`).first();
        this.favoritedTab = page.getByText('Favorited Posts');
                this.articlePreviewLink2 = page.locator('a.preview-link').first();


    }

    // ===================methods=========================

    async addToFavorites() {
        await this.homePagebutton.click();
    //    const article= this.page.locator('a.preview-link').first().innerText();
        await this.favoriteButton.click();
        await this.usernameButton.click();
        await this.favoritedTab.click();
        await this.page.waitForTimeout(4000);
       
    }

    async unfavoriteArticle() {
        await this.articlePreviewLink2.click();
        // await this.page.reload();
    }
    //===================assertion=======================
     async assertFavoriteAdded() {
     expect(this.articlePreviewLink).toBeVisible();
     }

     async assertFavoriteRemoved() {
        expect(this.articlePreviewLink).not.toBeVisible();
     }

}