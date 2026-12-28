import { test, expect } from '../../src/fixtures/apifixtures.js'

const TOKEN = process.env.API_TOKEN!;
let AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

async function createUser(apiHelper: any) {
    let userData = {
        name: 'Max Still2',
        email: `MaxStil234_${Date.now()}@zini.example`,
        gender: 'male',
        status: 'active'
    }

    let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
    expect(response.status).toBe(201);
    return response.body;
}

test('POST - create a user', { tag: ['@sanity', '@regression', '@api'] }, async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);

    let response = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Max Still2');
})

test('PUT - update a user', { tag: ['@sanity', '@regression', '@api'] }, async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);

    let userData = {
        name: 'Max Still23',
        status: 'inactive'
    }

    let response = await apiHelper.put(`/public/v2/users/${userResponse.id}`, userData, AUTH_HEADER);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe(userData.name);
    expect(response.body.status).toBe(userData.status);

    let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(response.body.name).toBe(userData.name);
    expect(response.body.status).toBe(userData.status);
})

test('DELETE - delete a user', { tag: ['@sanity', '@regression', '@api'] }, async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);

    let response = await apiHelper.delete(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(response.status).toBe(204);

    let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(404);
    expect(getResponse.body.message).toBe('Resource not found');
})