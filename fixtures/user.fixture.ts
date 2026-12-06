import { test as base, expect } from '@playwright/test';
import { buildUser, User } from '../utils/test-data';

export const test = base.extend<{ user: User }>({
  user: async ({ request }, use, testInfo) => {
    const u = buildUser();
    testInfo.annotations.push({ type: 'user', description: u.email });

    const res = await request.post('/api/createAccount', {
      form: {
        name: u.name, email: u.email, password: u.password, title: 'Mr',
        birth_date: '10', birth_month: '5', birth_year: '1998',
        firstname: u.firstName, lastname: u.lastName, company: 'QA',
        address1: u.address, address2: '', country: u.country,
        zipcode: u.zipcode, state: u.state, city: u.city, mobile_number: u.mobile,
      },
    });
    expect(JSON.parse(await res.text()).responseCode).toBe(201);

    await use(u);

    await request.delete('/api/deleteAccount', {
      form: { email: u.email, password: u.password },
    });
  },
});

export { expect };