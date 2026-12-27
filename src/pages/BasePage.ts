import { Locator, Page } from "@playwright/test";

export class BasePage {

    protected readonly page: Page;

    //common locators across all pages
    protected readonly logo: Locator;
    protected readonly searchBox: Locator;
    protected readonly searchIcon: Locator;
    protected readonly footerLink: Locator;
    protected readonly currency: Locator;
    protected readonly cartButtton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.logo = page.getByAltText('naveenopencart');
        this.searchBox = page.getByPlaceholder('Search');
        this.searchIcon = page.locator('div#search button');
        this.currency = page.locator('#form-currency');
        this.footerLink = page.locator('footer a');
        this.cartButtton = page.locator('div#cart button');
    }

    async isLogoVisible(): Promise<boolean> {
        return await this.logo.isVisible();
    }

    async isSearchBoxVisible(): Promise<boolean> {
        return await this.searchBox.isVisible();
    }

    async isCurrencyBoxVisible(): Promise<boolean> {
        return await this.currency.isVisible();
    }

    async isCartButtonVisible(): Promise<boolean> {
        return await this.cartButtton.isVisible();
    }

    async getPageFooterCount(): Promise<number> {
        return await this.footerLink.count();
    }

    async getPageFooters(): Promise<string[]> {
        return await this.footerLink.allInnerTexts();
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    getCurrentUrl(): string {
        return this.page.url();
    }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('load');
    }

    async takeScreenshot(name: string) {
        await this.page.screenshot({
            fullPage: true,
            path: `reports/screenshot/${name}.png`
        })
    }
}