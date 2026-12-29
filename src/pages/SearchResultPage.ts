import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class SearchResultPage extends BasePage {

    private readonly searchResults: Locator;
    private readonly noResultMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator('div.product-layout');
        this.noResultMessage = page.getByText('There is no product that matches the search criteria.', { exact: true });
    };

    async getProductSearchResultCount(): Promise<number> {
        return await this.searchResults.count();
    }

    async selectProduct(productName: string): Promise<void> {
        await this.page.getByRole('link', { name: productName }).first().click();
    }

    getNoResultsMessage(): Locator {
        return this.noResultMessage;
    }

    getSearchResults(): Locator {
        return this.searchResults;
    }

}