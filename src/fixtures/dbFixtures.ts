import { test as baseTest } from '@playwright/test'
import { DbHelper } from "../utils/DbHelper.js";

type dbFixtures = {
    dbHelper: DbHelper;
};

export const test = baseTest.extend<dbFixtures>({
    dbHelper: async ({ }, use) => {
        let dbHelper = new DbHelper();
        try {
            await use(dbHelper)
        } finally {
            await dbHelper.close();
        }
    }
});

export { expect } from '@playwright/test';