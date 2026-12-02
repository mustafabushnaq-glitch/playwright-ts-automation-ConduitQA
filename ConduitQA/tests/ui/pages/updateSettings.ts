import { expect, type Locator, type Page } from '@playwright/test';

export class UpdateSettingsPage {
    // ===================locator=========================
    readonly page: Page;
    readonly SettingsLink: Locator;
    readonly profileImageInput: Locator;
    readonly usernameInput: Locator;
    readonly bioInput: Locator;
    readonly emailInput: Locator;
    readonly newPasswordInput: Locator;
    readonly updateSettingsButton: Locator;

    // ===================variables=======================
    readonly url: string = 'https://demo.realworld.show/'
    // ===================constructor=====================
    constructor(page: Page) {
        this.page = page;
        this.SettingsLink = page.getByText('Settings');
        this.profileImageInput = page.getByPlaceholder('URL of profile picture');
        this.usernameInput = page.getByPlaceholder('username');
        this.bioInput = page.getByPlaceholder('Short bio about you');
        this.emailInput = page.getByPlaceholder('Email');
        this.newPasswordInput = page.getByPlaceholder('New Password');
        this.updateSettingsButton = page.locator("//button[normalize-space()='Update Settings']");
    }

    // ===================methods=========================
    // -------------------action--------------------------
    async navigateToSettingsPage() {
        await this.SettingsLink.click();
    }

    async updateSettings(profileImage: string, username: string, bio: string, email: string, newPassword: string) {
        await this.profileImageInput.fill(profileImage);
        await this.usernameInput.fill(username);
        await this.bioInput.fill(bio);
        await this.emailInput.fill(email);
        await this.newPasswordInput.fill(newPassword);
        await this.updateSettingsButton.click();
    }
}
