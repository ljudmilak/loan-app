import { Page } from '@playwright/test';
import { FinalPageForm } from '../components/FinalPageForm';
import { SuccessPopup } from '../components/SuccessPopup';

export class FinalPage {
    readonly form: FinalPageForm;
    readonly successPopup: SuccessPopup;

    constructor(page: Page) {
        this.form = new FinalPageForm(page);
        this.successPopup = new SuccessPopup(page);
    }

    async expectPageLoaded() {
        await this.form.expectVisible();
    }
}

