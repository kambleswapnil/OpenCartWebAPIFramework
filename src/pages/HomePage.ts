import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class HomePage extends BasePage {

    //private locators:
    private readonly logoutLink: Locator;
    private readonly headers: Locator;
    private readonly username: Locator;
    // private readonly search: Locator;
    // private readonly searchIcon: Locator;

    constructor(page: Page) {
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.headers = page.getByRole('heading', { level: 2 });
        this.username = page.getByRole('link', { name: 'username' });
        // this.search = page.getByRole('textbox', { name: 'Search' });
        // this.searchIcon = page.locator('div#search button');
    }

    // async getHomePageTitle(): Promise<string> {
    //     return await this.page.title();
    // }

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