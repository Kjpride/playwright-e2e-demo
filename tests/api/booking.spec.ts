import { test, expect, type APIRequestContext } from '@playwright/test';

// Restful-Booker is a public API built for practicing API testing.
// https://restful-booker.herokuapp.com/apidoc/index.html

const newBooking = {
  firstname: 'Kevin',
  lastname: 'QA',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
  additionalneeds: 'Breakfast',
};

async function getToken(request: APIRequestContext): Promise<string> {
  const res = await request.post('/auth', {
    data: { username: 'admin', password: 'password123' }, // public demo credentials
  });
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.token).toBeTruthy();
  return body.token;
}

test.describe.configure({ mode: 'serial' });

test.describe('Booking API (CRUD)', () => {
  let bookingId: number;

  test('POST /booking creates a booking', async ({ request }) => {
    const res = await request.post('/booking', { data: newBooking });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toMatchObject(newBooking);
    bookingId = body.bookingid;
  });

  test('GET /booking/:id returns the created booking', async ({ request }) => {
    const res = await request.get(`/booking/${bookingId}`);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(newBooking);
  });

  test('PATCH /booking/:id without a token is rejected', async ({ request }) => {
    const res = await request.patch(`/booking/${bookingId}`, { data: { totalprice: 1 } });
    expect(res.status()).toBe(403);
  });

  test('PATCH /booking/:id with a token updates the price', async ({ request }) => {
    const token = await getToken(request);
    const res = await request.patch(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      data: { totalprice: 200 },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).totalprice).toBe(200);
  });

  test('DELETE /booking/:id removes it, and GET returns 404', async ({ request }) => {
    const token = await getToken(request);
    const del = await request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(del.status()).toBe(201);

    const get = await request.get(`/booking/${bookingId}`);
    expect(get.status()).toBe(404);
  });
});

test('POST /auth with wrong credentials does not return a token', async ({ request }) => {
  const res = await request.post('/auth', { data: { username: 'admin', password: 'nope' } });
  const body = await res.json();
  expect(body.token).toBeUndefined();
  expect(body.reason).toBe('Bad credentials');
});
