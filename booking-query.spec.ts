import { test, expect } from '@playwright/test';
import { createBookingBody } from './APIHelper.ts';

test('Create booking and retrieve ID using query parameters', async ({ request }) => {

    const bookingData = createBookingBody();

    // POST: Create booking
    const postResponse = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        { data: bookingData }
    );

    expect(postResponse.status()).toBe(200);
    expect(postResponse.statusText()).toBe('OK');
    expect(postResponse.headers()['content-type']).toContain('application/json');

    const postBody = await postResponse.json();
    const bookingId = postBody.bookingid;

    expect(bookingId).toBeTruthy();
    expect(postBody.booking.firstname).toBe(bookingData.firstname);
    expect(postBody.booking.lastname).toBe(bookingData.lastname);
    expect(postBody.booking.bookingdates.checkin).toBe(
        bookingData.bookingdates.checkin
    );

    console.log('POST Booking ID:', bookingId);
    console.log('POST Response:', postBody);

    // GET: Search using query parameters
    const getResponse = await request.get(
        'https://restful-booker.herokuapp.com/booking',
        {
            params: {
                firstname: bookingData.firstname,
                lastname: bookingData.lastname
            }
        }
    );

    expect(getResponse.status()).toBe(200);
    expect(getResponse.statusText()).toBe('OK');

    const bookingIds = await getResponse.json();

    expect(Array.isArray(bookingIds)).toBe(true);

    console.log('Retrieved Booking IDs:', bookingIds);

    // Verify that GET returns the created booking ID
    const matchingBooking = bookingIds.some(
        (item: { bookingid: number }) => item.bookingid === bookingId
    );

    expect(matchingBooking).toBe(true);
});