
import { test as baseTest } from "@playwright/test";
import { ApiHelper } from "../api/ApiHelper.js";

type apiFixture = {
    apiHelper: ApiHelper;
}

export let test = baseTest.extend<apiFixture>({

    apiHelper: async ({ request }, use) => {
        let apiHelper = new ApiHelper(request, process.env.API_BASE_URL!);
        await use(apiHelper);
    }
})

export { expect } from '@playwright/test';