import { test, expect } from '../../fixtures/user.fixture';

test('@regression verifyLogin menerima akun yang valid', async ({ request, user }) => {
  const res = await request.post('/api/verifyLogin', {
    form: { email: user.email, password: user.password },
  });
  expect(JSON.parse(await res.text()).responseCode).toBe(200);
});

test('@regression verifyLogin menolak request tanpa email', async ({ request }) => {
  const res = await request.post('/api/verifyLogin', {
    form: { password: 'apa-saja' },
  });
  expect(JSON.parse(await res.text()).responseCode).toBe(400);
});

test('@regression detail akun sesuai dengan data yang dibuat', async ({ request, user }) => {
  const res = await request.get('/api/getUserDetailByEmail', {
    params: { email: user.email },
  });
  const body = JSON.parse(await res.text());
  expect(body.responseCode).toBe(200);
  expect(body.user).toMatchObject({ email: user.email, name: user.name });
});

test('@regression searchProduct tanpa parameter ditolak', async ({ request }) => {
  const res = await request.post('/api/searchProduct');
  expect(JSON.parse(await res.text()).responseCode).toBe(400);
});

test('@regression updateAccount mengubah data akun', async ({ request, user }) => {
    const newName = `${user.name} Updated`;
  
    const res = await request.put('/api/updateAccount', {
      form: {
        name: newName, email: user.email, password: user.password, title: 'Mr',
        birth_date: '10', birth_month: '5', birth_year: '1998',
        firstname: user.firstName, lastname: user.lastName, company: 'QA',
        address1: user.address, address2: '', country: user.country,
        zipcode: user.zipcode, state: user.state, city: user.city, mobile_number: user.mobile,
      },
    });
    expect(JSON.parse(await res.text()).responseCode).toBe(200);
  
    const detail = await request.get('/api/getUserDetailByEmail', {
      params: { email: user.email },
    });
    expect(JSON.parse(await detail.text()).user.name).toBe(newName);
  });