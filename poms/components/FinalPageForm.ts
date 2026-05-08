
import { expect, Page } from '@playwright/test';

export class FinalPageForm {
    private readonly fullNameInput;
    private readonly languageSelect;
    private readonly continueButton;

    constructor(page: Page) {
        this.fullNameInput = page.getByTestId('final-page-full-name');
        this.languageSelect = page.getByTestId('final-page-communication-language');
        this.continueButton = page.getByTestId('final-page-continue-button');
    }

    async expectVisible() {
        await expect(this.fullNameInput).toBeVisible();
        await expect(this.languageSelect).toBeVisible();
        await expect(this.continueButton).toBeVisible();
    }

    async expectSwitch() {
        await expect(this.continueButton).toBeVisible();
        await expect(this.continueButton).toBeEnabled();
    }

    async checkFullName() {
        await expect(this.fullNameInput).toHaveValue('Name Surname');
    }

    async selectLanguage() {
        await this.languageSelect.selectOption('Russian');
    }

    async submit() {
        await expect(this.continueButton).toBeEnabled();
        await this.continueButton.click();
    }
}
