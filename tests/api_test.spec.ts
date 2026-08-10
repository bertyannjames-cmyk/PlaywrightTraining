import { test, expect } from '@playwright/test';

test('API Get Request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users', {
        headers: {
            'x-api-key': 'pro_a2c15b87d024eeff67d77f717f1fb0831e12e43f15305a68781b5a62f38f85fb',
        },
    });

    //Verifying response code
    expect(response.status()).toBe(200)

    //Verifying response body
    const text = await response.text()
    expect(text).toContain('Janet')

    const responseObj = await response.json()
    console.log(responseObj)
    expect (responseObj.data[0].first_name).toEqual('George')

}); 


test('API POST Request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        headers: {
            'x-api-key': 'pro_a2c15b87d024eeff67d77f717f1fb0831e12e43f15305a68781b5a62f38f85fb',
            'content-type':'application/json'
        },
        data: {
            'name':'Varys'
        }
    });

    //Verifying response code
    expect(response.status()).toBe(201)

    //Verifying response body
    const text = await response.text()
    expect(text).toContain('Varys')
});


test('API PUT Request', async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/2', {
        headers: {
            'x-api-key': 'pro_a2c15b87d024eeff67d77f717f1fb0831e12e43f15305a68781b5a62f38f85fb',
            'content-type':'application/json'
        },
        data: {
            'name':'Varys',
            'job':'zion resident'
        }
    });

    //Verifying response code
    expect(response.status()).toBe(200)

    //Verifying response body
    const text = await response.text()
    expect(text).toContain('Varys')
});