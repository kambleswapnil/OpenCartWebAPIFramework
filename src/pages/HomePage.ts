import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage {

    //private locators:
    private readonly logoutLink: Locator;
    private readonly headers: Locator;

    constructor(page: Page) {
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.headers = page.getByRole('heading', { level: 2 });
    }

    async isLogoutLinkExist(): Promise<boolean> {
        return await this.logoutLink.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.headers.allInnerTexts();
    }

    async doSearch(searchKey: string) {
        console.log(`search key: ${searchKey}`);
        await this.searchBox.fill(searchKey);
        await this.searchIcon.click();
    }

}