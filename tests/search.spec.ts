
import { test, expect } from '../src/fixtures/pagefixtures.js';
import { CsvHelper } from '../src/utils/CsvHelper.js';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.APPUSERNAME!, process.env.APPPASSWORD!);
});

const productData = CsvHelper.readCsv('src/data/product.csv');
for (const row of productData) {
    test(`verify search with product - ${row.searchKey} : ${row.productName}`, { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage, searchResultPage }) => {
        await homePage.doSearch(row.searchKey);
        expect(await searchResultPage.getProductSearchResultCount()).toBe(Number(row.resultCount));
    })
}

for (const row of productData) {
    test(`verify user is able to land on the product page - ${row.searchKey} : ${row.productName}`, { tag: ['@sanity', '@regression', '@ui'] }, async ({ homePage, searchResultPage, page }) => {
        await homePage.doSearch(row.searchKey);
        await searchResultPage.selectProduct(row.productName);
        expect(await page.title()).toBe(row.productName);
    })
}

test('verify search with nonexistent product',
    { tag: ['@regression', '@ui', '@negative'] },
    async ({ homePage, searchResultPage }) => {

        const invalidProduct = 'InvalidProductXYZ98765';

        await homePage.doSearch(invalidProduct);

        await expect(
            searchResultPage.getNoResultsMessage()
        ).toBeVisible();

        await expect(
            searchResultPage.getSearchResults()
        ).toHaveCount(0);

    });