import { expect, Page } from '@playwright/test';

export class LoginPopup {
    private readonly usernameInput;
    private readonly passwordInput;
    private readonly continueButton;

    constructor(page: Page) {
        this.usernameInput = page.getByTestId('login-popup-username-input');
        this.passwordInput = page.getByTestId('login-popup-password-input');
        this.continueButton = page.getByTestId('login-popup-continue-button');
    }

    async expectVisible() {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
    }

    async login(username: string, password: string) {
        await this.expectVisible();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await expect(this.continueButton).toBeEnabled();
        await this.continueButton.click();
    }
}
