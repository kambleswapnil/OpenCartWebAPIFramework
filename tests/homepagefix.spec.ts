
import { test, expect } from '../src/fixtures/pagefixtures.js';

test.beforeEach(async ({ loginPage }) => {
    // loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin('pwtestbatch@open.com', 'pw123');
    // homePage = new HomePage(page);
})

test('home page title test', { tag: ['@smoke', '@sanity', '@regression', '@ui'] }, async ({ homePage }) => {
    let pageTitle = await homePage.getPageTitle();
    console.log('home page title:', pageTitle);
    expect(pageTitle).toBe('My Account')
});

test('logout link exist test', { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage }) => {
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})

test('home page headers exist test', { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage }) => {
    let allHeaders = await homePage.getHomePageHeaders();
    console.log('home page headers: ', allHeaders);
    expect(allHeaders).toHaveLength(4);
    expect(allHeaders).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ]);
})