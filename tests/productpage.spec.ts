

import { test, expect } from '../src/fixtures/pagefixtures.js'
import { CsvHelper } from '../src/utils/CsvHelper.js';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
});

test('verify company logo exists on product page', { tag: ['@regression', '@ui'] }, async ({ homePage, searchResultPage, basePage }) => {
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    // expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('verify product image count', { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage, searchResultPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    let imgCount = await productInfoPage.getProductImagesCount();
    console.log('total image count: ', imgCount);
    expect(imgCount).toBe(4);
});

test('verify product Information/Data', { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage, searchResultPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log('Actual Product Details: ', actualProductInfoMap);
    // expect.soft(actualProductInfoMap.get('ProductHeader')).toBe('MacBook Pro');
    // expect.soft(actualProductInfoMap.get('ProductImages')).toBe('4');
    expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple');
    expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18');
    expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800');
    expect.soft(actualProductInfoMap.get('Availability')).toBe('Out Of Stock');
    expect.soft(actualProductInfoMap.get('ProductPrice')).toBe('$2,000.00');
    expect.soft(actualProductInfoMap.get('ExTaxPrice')).toBe('$2,000.00');
})

const productData = CsvHelper.readCsv('src/data/product.csv');
for (const row of productData) {
    test(`verify product Information/Data - ${row.searchKey} : ${row.productName}`, { tag: ['@regression', '@ui'] }, async ({ homePage, searchResultPage, productInfoPage }) => {
        await homePage.doSearch(row.searchKey);
        await searchResultPage.selectProduct(row.productName);
        let actualProductInfoMap = await productInfoPage.getProductInfo();
        console.log('Actual Product Details: ', actualProductInfoMap);
        // expect.soft(actualProductInfoMap.get('ProductHeader')).toBe(row.productName);
        expect.soft(actualProductInfoMap.get('ProductImages')).toBe(Number(row.productImages));
        expect.soft(actualProductInfoMap.get('Brand')).toBe(row.brand);
        expect.soft(actualProductInfoMap.get('Product Code')).toBe(row.productCode);
        expect.soft(actualProductInfoMap.get('Reward Points')).toBe(row.rewardPoints || undefined);
        expect.soft(actualProductInfoMap.get('Availability')).toBe(row.availability);
        expect.soft(actualProductInfoMap.get('ProductPrice')).toBe(row.productPrice);
        expect.soft(actualProductInfoMap.get('ExTaxPrice')).toBe(row.exTaxPrice);
    })
};
