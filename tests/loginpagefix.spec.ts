import { test, expect } from '../src/fixtures/pagefixtures.js'
import { LoginPage } from '../src/pages/LoginPage.js';
import { CsvHelper } from '../src/utils/CsvHelper.js';
import { ExcelHelper } from '../src/utils/ExcelHelper.js';
import { JsonHelper } from '../src/utils/JsonHelper.js';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
})

test('login page title test', { tag: ['@sanity', '@regression', '@ui'] }, async ({ loginPage }) => {

    let pageTitle = await loginPage.getPageTitle();
    console.log('login page title:', pageTitle);
    expect(pageTitle).toBe('Account Login');
});

test('forgot pwd link exist test', { tag: ['@sanity', '@regression', '@ui'] }, async ({ loginPage }) => {

    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();
});

test.skip('user is able to login to app test', { tag: ['@smoke', '@sanity', '@regression', '@ui'] }, async ({ loginPage, homePage }) => {
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})

//DD_1. Sequence mode -- only 1 test is running with test data one by one using testData from fixture
test('login to app using wrong credentials with data driven test', { tag: ['@sanity', '@regression', '@ui'] }, async ({ loginPage, testData }) => {
    for (let row of testData) {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }
})

//DD_2: without fixtures, parallel mode. read csv data directly and loop the test method row wise...
let testData = CsvHelper.readCsv('src/data/loginData.csv')
for (let row of testData) {
    test(`invalid login test with - ${row.username} : ${row.password}`, { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    })
}

let loginTestData = ExcelHelper.readExcel('src/data/OpenCartTestData.xlsx');
for (let row of loginTestData) {
    test(`invalid login test with excel data - ${row.username} : ${row.password}`, { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    })
}

let loginJSONData = JsonHelper.readJson("src/data/logindata.json");
for (let row of loginJSONData) {
    test(`invalid login test with JSON data - ${row.username}`, { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    })
}