import { test, expect } from '@playwright/test';
import { LoanCalculatorPage} from "../poms/pages/LoanPage";
import { LoginPopup } from '../poms/components/LoginPopup';
import { FinalPage } from '../poms/pages/FinalPage';

// test('default flow with mock', async ({page}) => {
//     // we have to define mock before navigation to the page
//     // our json response is
//     // {"paymentAmountMonthly":42.8}
//     // response code is 200
//     // response headers is application/json
//     // route to intercept is https:
//
//     // define the response body as json object
//     const amountValue: string = '22.3'
//     const amountResponse = {paymentAmountMonthly: amountValue};
//
//     // intercept the route only for specific query parameters (default values)
//     await page.route('**/api/loan-calc?amount=500&period=12', async route => {
//         await route.fulfill({
//             json: amountResponse,
//             // status: 200 by default
//             // status: 400 in case of error
//         });
//     });
//
//     await page.goto(serviceURL);
//     await expect(page.getByTestId('ib-small-loan-calculator-field-monthlyPayment')).toBeVisible();
//     const textContentElement = await page.getByTestId('ib-small-loan-calculator-field-monthlyPayment').textContent()
//     console.log(textContentElement)
//     const monthlyValue = textContentElement?.replace('€', '').trim() ?? ''
//     expect(monthlyValue).toBe(amountValue);
// })
//
// test('main flow', async ({ page }) => {
//   await page.goto(serviceURL);
//   await page.getByTestId('id-small-loan-calculator-field-apply').click();
//   await page.getByTestId('login-popup-username-input').click();
//   await page.getByTestId('login-popup-username-input').fill('usern');
//   await page.getByTestId('login-popup-username-input').press('Tab');
//   await page.getByTestId('login-popup-password-input').fill('pwd');
//   await page.getByTestId('login-popup-continue-button').click();
//   await page.getByTestId('final-page-continue-button').click();
//   await page.getByTestId('final-page-success-ok-button').click();
// });
//
// test('redirect flow', async ({ page, request }) => {
//   await page.goto(serviceURL);
//   await page.getByTestId('id-image-element-button-image-1').click();
//   await expect( page.getByTestId('id-small-loan-calculator-field-apply') ).toBeInViewport()
//   await page.getByTestId('id-image-element-button-image-2').click();
//   await expect( page.getByTestId('id-small-loan-calculator-field-apply') ).toBeInViewport()
// })

// test('Critical path', async ({ page }) => {
//     await page.goto(serviceURL);
//     await page.getByTestId("id-small-loan-calculator-field-amount").fill('500');
//     await page.getByTestId("ib-small-loan-calculator-field-period").selectOption('24');
//
//     const lastBtn = page.getByTestId('id-image-element-button-image-2')
//     await expect(lastBtn).toBeVisible()
//     await expect(lastBtn).toBeEnabled()
//     await lastBtn.scrollIntoViewIfNeeded()
//     await expect(lastBtn).toBeInViewport()
//     await page.getByTestId("id-small-loan-calculator-field-apply").click()
//     await page.getByTestId("login-popup-username-input").fill('test')
//     await page.getByTestId("login-popup-password-input").fill('test')
//     await page.getByTestId("login-popup-continue-button").click()
//     await expect(page.getByTestId("final-page-continue-button")).toBeVisible()
// })


test('Critical path', async ({ page }) => {
    const loanPage = new LoanCalculatorPage(page);
    const loginPopup = new LoginPopup(page);
    const finalPage = new FinalPage(page);
    const amount = '500';
    const period = '24'
    const mockedMonthlyAmount = 1;

    await page.route(`**/api/loan-calc**`, async route => {
        //await page.waitForTimeout(15000);
        console.log(route.request().url())
        await route.fulfill({status: 200, json: {paymentAmountMonthly: mockedMonthlyAmount}, contentType: "application/json"});
    });

    await loanPage.open();
    await loanPage.expectPageLoaded();
    await loanPage.form.setAmount(amount);

    const loanCalcResponse = page.waitForResponse('**/api/loan-calc?**');
    await loanPage.form.setPeriod(period);
    await loanCalcResponse;

    await loanPage.form.checkPeriod(period);
    await loanPage.form.checkMonthlyPayment(`${mockedMonthlyAmount}`);
    await loanPage.banners.clickSecondBanner();
    await loanPage.form.submit();
    await loginPopup.login('test', 'test');
    await finalPage.form.expectSwitch();
});


test('Full flow with second page and success popup', async ({ page }) => {
    const loanPage = new LoanCalculatorPage(page);
    const loginPopup = new LoginPopup(page);
    const finalPage = new FinalPage(page);
    const amount = '500';
    const period = '24'

    await loanPage.open();
    await loanPage.form.setAmount(amount);
    await loanPage.form.setPeriod(period);
    await loanPage.form.submit();

    await loginPopup.login('test', 'test');

    await finalPage.expectPageLoaded();
    await finalPage.form.checkFullName();
    await finalPage.form.selectLanguage();
    await finalPage.form.submit();

    await finalPage.successPopup.expectVisible();
    await finalPage.successPopup.close();

    await loanPage.open();
});

test('Error message for invalid amount', async ({ page }) => {
    const loanPage = new LoanCalculatorPage(page);

    await loanPage.open();

    await loanPage.form.setAmount('0');
    await loanPage.form.errorVisible();

    await loanPage.form.setAmount('500');
    await loanPage.form.errorHidden();
});


test('Loan calc  -  code 500 without response body', async ({ page }) => {
        const loanPage = new LoanCalculatorPage(page);
        const amount = '500';
        const period = '24'

        await page.route('**/api/loan-calc**', async route => {
            await route.fulfill({status: 500});
        });

        const responsePromise = page.waitForResponse('**/api/loan-calc**');

        await loanPage.open();
        await loanPage.form.setAmount(amount);
        await loanPage.form.setPeriod(period);

        const response = await responsePromise;

        expect(response.status()).toBe(500);
        await loanPage.form.errorVisible();
});

test('Loan calc - code 200 without response body', async ({ page }) => {
    const loanPage = new LoanCalculatorPage(page);
    const amount = '500';
    const period = '24'

    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({status: 200, body: ''});
    });

    const responsePromise = page.waitForResponse('**/api/loan-calc**');

    await loanPage.open();
    await loanPage.form.setAmount(amount);
    await loanPage.form.setPeriod(period);

    const response = await responsePromise;

    expect(response.status()).toBe(200);
    await loanPage.form.expectMonthlyPaymentIsNotCalculated();
});

test('Loan calc - 200 code with wrong key name', async ({ page }) => {
    const loanPage = new LoanCalculatorPage(page);
    const amount = '500';
    const period = '24'

    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({status: 200, json: {wrongKeyName: 123}});
    });

    const responsePromise = page.waitForResponse('**/api/loan-calc**');

    await loanPage.open();
    await loanPage.form.setAmount(amount);
    await loanPage.form.setPeriod(period);

    const response = await responsePromise;

    expect(response.status()).toBe(200);
    await loanPage.form.expectMonthlyPaymentIsNotCalculated();
});