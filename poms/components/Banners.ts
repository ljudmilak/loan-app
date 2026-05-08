import { expect, Page } from '@playwright/test';

export class Banners {
    private readonly banner1;
    private readonly banner2;

    constructor(page: Page) {
        this.banner1 = page.getByTestId('id-image-element-button-image-1');
        //this.banner2 = page.getByTestId('id-image-element-button-image-2').locator('');
        this.banner2 = page.locator('.ImageContainer').filter({ has: page.getByTestId('id-image-element-button-image-2') })

    }

    async expectVisible() {
        await expect(this.banner1).toBeVisible();
        await expect(this.banner2).toBeVisible();
    }

    async clickSecondBanner() {
        await this.banner2.scrollIntoViewIfNeeded();
        await expect(this.banner2).toBeInViewport();
        await this.banner2.click();
    }

}
