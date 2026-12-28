import { test as baseTest } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { LoginPage } from "../pages/LoginPage.js";
import { CsvHelper } from "../utils/CsvHelper.js";
import { SearchResultPage } from "../pages/SearchResultPage.js";
import { ProductInfoPage } from "../pages/ProductInfoPage.js";
import { BasePage } from "../pages/BasePage.js";

//define type for page fixtures:
type pageFixtures = {
    basePage: BasePage,
    loginPage: LoginPage,
    homePage: HomePage,
    searchResultPage: SearchResultPage,
    productInfoPage: ProductInfoPage,
    testData: Record<string, string>[]
};

//extends palywright base test:
export let test = baseTest.extend<pageFixtures>({
    basePage: async ({ page }, use) => {
        let basePage = new BasePage(page);
        await use(basePage);
    },

    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page);
        await use(homePage);
    },


    searchResultPage: async ({ page }, use) => {
        let searchResultPage = new SearchResultPage(page);
        await use(searchResultPage);
    },

    productInfoPage: async ({ page }, use) => {
        let productInfoPage = new ProductInfoPage(page);
        await use(productInfoPage);
    },

    testData: async ({ }, use) => {
        let testData = CsvHelper.readCsv('src/data/loginData.csv');
        await use(testData);
    }
});

export { expect } from "@playwright/test";