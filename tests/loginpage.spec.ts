import { expect, test } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage.js";
import { HomePage } from "../src/pages/HomePage.js";
import { BasePage } from "../src/pages/BasePage.js";

let basePage: BasePage;
let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage = new HomePage(page);
    basePage = new BasePage(page);
})

test('login page title test', { tag: ['@regression', '@ui'] }, async () => {

    // let pageTitle = await loginPage.getLoginPageTitle();
    let pageTitle = await basePage.getPageTitle();
    console.log('login page title:', pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('forgot pwd link exist test', async () => {

    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();
});

test('user is able to login to app test', { tag: ['@regression', '@ui'] }, async () => {
    await loginPage.doLogin('pwtestbatch@open.com', 'pw123');
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})