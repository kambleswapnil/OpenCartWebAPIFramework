
import { test, expect } from '../../src/fixtures/apifixtures.js'

test.describe.serial('running e2e go rest crud api tests', () => {

    let userId: number;
    const TOKEN = process.env.API_TOKEN!;
    let AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

    //GET test
    test('GET API -- get all users', { tag: ['@smoke', '@sanity', '@regression', '@api'] }, async ({ apiHelper }) => {
        let response = await apiHelper.get('/public/v2/users', AUTH_HEADER);
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    })

    test('POST API -- create a user', { tag: ['@regression', '@api'] }, async ({ apiHelper }) => {

        let userData = {
            name: 'Max Still2',
            email: `MaxStil234_${Date.now()}@zini.example`,
            gender: 'male',
            status: 'active'
        }

        let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(userData.name);
        userId = response.body.id;
        console.log('Created User Id: ', userId);
    })

    test('PUT API -- update user', { tag: ['@regression', '@api'] }, async ({ apiHelper }) => {

        let userData = {
            name: 'Max Still23',
            status: 'inactive'
        }

        let response = await apiHelper.put(`/public/v2/users/${userId}`, userData, AUTH_HEADER);
        expect(response.status).toBe(200);
        expect(response.body.name).toBe(userData.name);
        expect(response.body.status).toBe(userData.status);
    });

    test('DELETE API -- Delete a user', { tag: ['@regression', '@api'] }, async ({ apiHelper }) => {
        let response = await apiHelper.delete(`/public/v2/users/${userId}`, AUTH_HEADER);
        expect(response.status).toBe(204);
    })

});