const { test, expect } = require('@playwright/test');

test('Verify invalid booking ID returns 404', async ({ request }) => {
    const response = await request.get(
        'https://restful-booker.herokuapp.com/booking/999999999'
    );

    expect(response.status()).toBe(404);

    console.log('Negative API Test Status:', response.status());
});