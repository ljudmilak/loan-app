import { Page } from '@playwright/test';
import { LoanCalculatorForm } from '../components/LoanCalculatorForm';
import { Banners } from '../components/Banners';

export class LoanCalculatorPage {
    private static readonly URL = 'https://loan-app.tallinn-learning.ee/small-loan';

    readonly form: LoanCalculatorForm;
    readonly banners: Banners;

    constructor(private readonly page: Page) {
        this.form = new LoanCalculatorForm(page);
        this.banners = new Banners(page);
    }

    async open() {
        await this.page.goto(LoanCalculatorPage.URL);
    }

    async expectPageLoaded() {
        await this.form.expectVisible();
        await this.banners.expectVisible();
    }
}

