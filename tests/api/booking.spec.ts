import { test, expect } from '@playwright/test';
import { loadEnv } from '../../utils/env';
import { Booking, createBooking, deleteBooking, getToken, newBooking } from '../../utils/booking';

const env = loadEnv();

test.describe('Auth', () => {
  test('valid admin credentials return a token', async ({ request }) => {
    const token = await getToken(request, env.apiAdmin);
    expect(token.length).toBeGreaterThan(5);
  });

  test('bad credentials do not return a token', async ({ request }) => {
    // Restful-Booker answers 200 with a "reason" instead of a 401, so we check the body.
    const res = await request.post('/auth', { data: { username: 'admin', password: 'wrong' } });
    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });
});

test.describe('Booking lifecycle', () => {
  let token: string;
  let id: number;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext({ baseURL: env.apiBaseUrl });
    token = await getToken(request, env.apiAdmin);
    await request.dispose();
  });

  test.afterEach(async ({ request }) => {
    if (id) await deleteBooking(request, id, token);
    id = 0;
  });

  test('a created booking can be read back with the same details', async ({ request }) => {
    const booking = newBooking();
    id = await createBooking(request, booking);

    const res = await request.get(`/booking/${id}`);
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(booking);
  });

  test('response shape of a created booking', async ({ request }) => {
    const res = await request.post('/booking', { data: newBooking() });
    const body = await res.json();
    id = body.bookingid;

    expect(res.status()).toBe(200);
    expect(typeof body.bookingid).toBe('number');
    expect(Object.keys(body.booking).sort()).toEqual(
      ['additionalneeds', 'bookingdates', 'depositpaid', 'firstname', 'lastname', 'totalprice'],
    );
  });

  test('the booking appears when searching by last name', async ({ request }) => {
    const lastname = `Test${Date.now()}`;
    id = await createBooking(request, newBooking({ lastname }));

    const res = await request.get('/booking', { params: { lastname } });
    expect(res.status()).toBe(200);
    expect(await res.json()).toContainEqual({ bookingid: id });
  });

  test('an authorised update changes the booking', async ({ request }) => {
    id = await createBooking(request, newBooking());
    const updated: Booking = newBooking({ firstname: 'Margaret', totalprice: 999 });

    const put = await request.put(`/booking/${id}`, { data: updated, headers: { Cookie: `token=${token}` } });
    expect(put.status()).toBe(200);

    const get = await request.get(`/booking/${id}`);
    expect(await get.json()).toEqual(updated);
  });

  test('an update without a token is forbidden and changes nothing', async ({ request }) => {
    const original = newBooking();
    id = await createBooking(request, original);

    const put = await request.put(`/booking/${id}`, { data: newBooking({ firstname: 'Mallory' }) });
    expect(put.status()).toBe(403);

    const get = await request.get(`/booking/${id}`);
    expect((await get.json()).firstname).toBe(original.firstname);
  });

  test('a deleted booking is gone', async ({ request }) => {
    id = await createBooking(request, newBooking());

    const del = await request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
    expect(del.status()).toBe(201);

    const get = await request.get(`/booking/${id}`);
    expect(get.status()).toBe(404);
    id = 0;
  });
});

test.describe('Negative cases', () => {
  test('reading a booking that does not exist returns 404', async ({ request }) => {
    const res = await request.get('/booking/99999999');
    expect(res.status()).toBe(404);
  });

  test('a booking missing required fields is rejected', async ({ request }) => {
    const res = await request.post('/booking', { data: { firstname: 'Only' } });
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });
});
