
require('dotenv').config();

const { test, expect } = require('@playwright/test');

test('API Request Chaining - Create, Read and Delete Booking', async ({ request }) => {
  const baseURL = 'https://restful-booker.herokuapp.com';

  // Check authentication credentials
  const username = process.env.RB_USERNAME;
  const password = process.env.RB_PASSWORD;

  expect(username).toBeTruthy();
  expect(password).toBeTruthy();

  // 1. Create a booking
  const createResponse = await request.post(`${baseURL}/booking`, {
    data: {
      firstname: 'Script',
      lastname: 'Execute',
      totalprice: 1200,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-01-10',
        checkout: '2026-01-15'
      },
      additionalneeds: 'Breakfast'
    }
  });

  expect(createResponse.status()).toBe(200);

  const createdBooking = await createResponse.json();
  const bookingId = createdBooking.bookingid;

  expect(bookingId).toBeTruthy();
  console.log('Generated Booking ID:', bookingId);

  // 2. Retrieve booking details
  const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  const bookingDetails = await getResponse.json();

  expect(bookingDetails.firstname).toBe('Script');
  expect(bookingDetails.lastname).toBe('Execute');
  expect(bookingDetails.totalprice).toBe(1200);
  expect(bookingDetails.bookingdates.checkin).toBe('2026-01-10');

  // 3. Generate authentication token
  const authResponse = await request.post(`${baseURL}/auth`, {
    data: {
      username,
      password
    }
  });

  expect(authResponse.status()).toBe(200);

  const authData = await authResponse.json();
  const token = authData.token;

  expect(token).toBeTruthy();

  // 4. Delete the booking
  const deleteResponse = await request.delete(`${baseURL}/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  expect(deleteResponse.status()).toBe(201);

  // 5. Verify booking deletion
  const verifyResponse = await request.get(`${baseURL}/booking/${bookingId}`);

  expect(verifyResponse.status()).toBe(404);

  console.log('Booking deleted successfully:', bookingId);
});
