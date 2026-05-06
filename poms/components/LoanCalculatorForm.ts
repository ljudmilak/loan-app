import { expect, Page } from '@playwright/test';

export class LoanCalculatorForm {
    private readonly amountInput;
    private readonly periodSelect;
    private readonly applyButton;
    private readonly monthlyPayment;
    private readonly errorMessage;

    constructor(page: Page) {
        this.amountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.periodSelect = page.getByTestId('ib-small-loan-calculator-field-period');
        this.applyButton = page.getByTestId('id-small-loan-calculator-field-apply');
        this.monthlyPayment = page.getByTestId('ib-small-loan-calculator-field-monthlyPayment');
        this.errorMessage = page.getByTestId('id-small-loan-calculator-field-error');
    }

    async expectVisible() {
        await expect(this.amountInput).toBeVisible();
        await expect(this.periodSelect).toBeVisible();
        await expect(this.applyButton).toBeVisible();
        await expect(this.monthlyPayment).toBeVisible();
    }

    async fill(amount: string, period: string) {
        await this.amountInput.fill(amount);
        await this.periodSelect.selectOption(period);
    }

    async submit() {
        await expect(this.applyButton).toBeEnabled();
        await this.applyButton.click();
    }

    async errorVisible() {
        await expect(this.errorMessage).toBeVisible();
    }

    async errorHidden() {
        await expect(this.errorMessage).toBeHidden();
    }

}
