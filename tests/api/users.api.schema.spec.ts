
import { test, expect } from '../../src/fixtures/apifixtures.js'
import { Ajv } from 'ajv';

//setup the ajv
let ajv = new Ajv();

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

let userSchema = {
    "type": "object",
    "properties": {
        "id": {
            "type": "number"
        },
        "name": {
            "type": "string"
        },
        "email": {
            "type": "string"
        },
        "gender": {
            "type": "string"
        },
        "status": {
            "type": "string"
        }
    },
    "required": [
        "id",
        "name",
        "email",
        "gender",
        "status"
    ]
};

test('POST - create a user', { tag: ['@regression', '@api'] }, async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);

    let response = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
    expect(response.status).toBe(200);

    let validate = ajv.compile(userSchema);
    let isSchemaValid = validate(response.body);

    if (!isSchemaValid) {
        console.log('Schema errors: ', validate.errors);
    }

    expect(isSchemaValid).toBeTruthy();
});

let userArraySchema = {
    "type": "array",
    "items": userSchema
};

test('POST - get all user', { tag: ['@regression', '@api'] }, async ({ apiHelper }) => {

    let getUsersResponse = await apiHelper.get(`/public/v2/users`, AUTH_HEADER);
    expect(getUsersResponse.status).toBe(200);

    let validate = ajv.compile(userArraySchema);
    let isSchemaValid = validate(getUsersResponse.body);

    if (!isSchemaValid) {
        console.log('Schema errors: ', validate.errors);
    }

    expect(isSchemaValid).toBeTruthy();
})