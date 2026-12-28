
import { test, expect } from '@playwright/test';

let OAUTH_CONFIG = {
    tokenURL: 'https://demo.totalshiftleft.ai/auth/oauth/token',
    clientId: process.env.OAUTH_CLIENT_ID!,
    clientSecret: process.env.OAUTH_CLIENT_SECRET!,
    grantType: process.env.GRANT_TYPE!
}

let accessToken: string;

test.beforeEach('POST - generate the access token', async ({ request }) => {
    let response = await request.post(OAUTH_CONFIG.tokenURL, {
        form: {
            grant_type: OAUTH_CONFIG.grantType,
            client_id: OAUTH_CONFIG.clientId,
            client_secret: OAUTH_CONFIG.clientSecret
        }
    });
    expect(response.status()).toBe(200);
    let jsonResponse = await response.json()
    accessToken = jsonResponse.access_token;
})

test('GET - get data', { tag: ['@smoke', '@sanity', '@regression', '@api'] }, async ({ request }) => {
    let baseURL = 'https://demo.totalshiftleft.ai';
    let endpointURL = '/auth/protected/oauth2';

    let response = await request.get(`${baseURL}${endpointURL}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });

    expect(response.status()).toBe(200);

})

test('GET - get product data', { tag: ['@sanity', '@regression', '@api'] }, async ({ request }) => {
    let baseURL = 'https://demo.totalshiftleft.ai';
    let endpointURL = '/api/v1/products';

    let queryParam = {
        page: '1',
        limit: '5',
        sort: 'price',
        order: 'desc'
    }

    let response = await request.get(`${baseURL}${endpointURL}`, {
        params: queryParam
    });

    expect(response.status()).toBe(200);

    let jsonResponse = await response.json();
    let data = jsonResponse.data[0];
    console.log(data);
})