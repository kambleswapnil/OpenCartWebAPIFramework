
import { test as baseTest } from "@playwright/test";
import { ApiHelper } from "../api/ApiHelper.js";

type apiFixture = {
    apiHelper: ApiHelper;
}

export let test = baseTest.extend<apiFixture>({

    apiHelper: async ({ request }, use) => {
        const baseURL = process.env.API_BASE_URL;

        if (!baseURL) {
            throw new Error(
                "API_BASE_URL environment variable is missing"
            );
        }

        const apiHelper = new ApiHelper(request, baseURL);

        await use(apiHelper);

    }
})

export { expect } from '@playwright/test';