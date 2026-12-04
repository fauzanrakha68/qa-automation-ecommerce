export type User = {
    name: string; email: string; password: string;
    firstName: string; lastName: string; address: string;
    country: string; state: string; city: string; zipcode: string; mobile: string;
  };
  
  export function buildUser(): User {
    const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
    return {
      name: `QA User ${id}`,
      email: `qa.${id}@example.com`,
      password: 'Passw0rd!123',
      firstName: 'QA', lastName: 'Tester', address: 'Jl. Contoh No. 1',
      country: 'Singapore', state: 'Jawa Barat', city: 'Bandung',
      zipcode: '40123', mobile: '081234567890',
    };
  }
  
  export const MESSAGES = {
    invalidLogin: 'Your email or password is incorrect!',
  };
  
  export const TEST_CARD = { number: '4111111111111111', cvc: '123', month: '12', year: '2030' };