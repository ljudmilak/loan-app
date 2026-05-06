import { expect, Page } from '@playwright/test';

export class SuccessPopup {
    private readonly okButton;

    constructor(page: Page) {
        this.okButton = page.getByTestId('final-page-success-ok-button');
    }

    async expectVisible() {
        await expect(this.okButton).toBeVisible();
    }

    async close() {
        await this.okButton.click();
    }
}
