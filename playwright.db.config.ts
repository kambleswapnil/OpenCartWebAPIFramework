
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import { error } from 'node:console';

const result = dotenv.config({
    path: 'config/.env.db.local',
    quiet: true
});

if (result.error) {
    throw new Error('Unable to load database environment configuration');
}

export default defineConfig({
    testDir: './tests/db',
    fullyParallel: false,
    workers: 1,
    retries: 0,
    timeout: 30000,
    forbidOnly: !!process.env.CI,
    outputDir: 'reports/db-results',
    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'reports/db-html-report',
            open: 'never'
        }]
    ]
});