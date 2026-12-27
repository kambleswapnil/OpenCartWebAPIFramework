
import { test, expect } from '@playwright/test';

let AUTH_TOKEN = { Authorization: 'Bearer gorest_NZnyvABUaOXJTl1lJLnZ3lnP0He3kKIE3vVjmrxvhcC1FaloQ' };

test('get user test', async ({ request }) => {
    let response = await request.get('https://gorest.co.in/public/v2/users/8747152', {
        headers: AUTH_TOKEN
    });
    console.log(response);

    let jsonBody = await response.json();
    console.log(jsonBody);

    console.log(response.status());
    console.log(response.statusText());

    expect(response.status()).toBe(200);
});

test('create a user test', async ({ request }) => {

    //js object
    let userData = {
        name: 'Max Still2',
        email: 'axStil234@zini.example',
        gender: 'male',
        status: 'active'
    }

    let response = await request.post('https://gorest.co.in/public/v2/users', {
        headers: AUTH_TOKEN,
        data: userData
    })

    let jsonBody = await response.json();
    console.log(jsonBody);

    console.log(response.status());
    console.log(response.statusText());
})

test('update a user test', async ({ request }) => {

    let userData = {
        name: 'Max Still23',
        email: 'axStil234@zini.example',
        gender: 'male',
        status: 'active'
    }

    let response = await request.put('https://gorest.co.in/public/v2/users/8745215', {
        headers: AUTH_TOKEN,
        data: userData
    });

    let jsonBody = await response.json();
    console.log(jsonBody);

    console.log(response.status());
    console.log(response.statusText());
});

test('patch a user test', async ({ request }) => {
    let userData = {
        status: 'inactive'
    }

    let response = await request.patch('https://gorest.co.in/public/v2/users/8745215', {
        headers: AUTH_TOKEN,
        data: userData
    });

    let jsonBody = await response.json();
    console.log(jsonBody);
    console.log(response.status());
    console.log(response.statusText());
});

test('delete a user test', async ({ request }) => {
    let response = await request.delete('https://gorest.co.in/public/v2/users/8745220', {
        headers: AUTH_TOKEN
    });


    console.log(response.status());
    console.log(response.statusText());
});