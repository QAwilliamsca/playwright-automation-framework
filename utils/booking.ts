import { APIRequestContext, expect } from '@playwright/test';
import { Credentials } from './env';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

/** A valid booking. Pass overrides to change one field per test. */
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Grace',
    lastname: 'Hopper',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

export async function getToken(request: APIRequestContext, admin: Credentials): Promise<string> {
  const res = await request.post('/auth', { data: admin });
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.token, 'auth should return a token').toBeTruthy();
  return body.token;
}

export async function createBooking(request: APIRequestContext, booking: Booking): Promise<number> {
  const res = await request.post('/booking', { data: booking });
  expect(res.status()).toBe(200);
  return (await res.json()).bookingid;
}

export async function deleteBooking(request: APIRequestContext, id: number, token: string) {
  await request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
}
