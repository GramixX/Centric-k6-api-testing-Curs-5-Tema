 
import http from 'k6/http';
import { sleep, check } from 'k6';

// Login + Authenticated Request
// Scop: autentificare si reutilizare JWT.

const BASE_URL = 'https://fakestoreapi.com';

const USER = {
  username: 'johnd',
  password: 'm38rmF$',
};

export const options = {
  stages: [
    { duration: '10s', target: 2 },
    { duration: '10s', target: 5 },
    { duration: '15s', target: 10 },
    { duration: '20s', target: 10 },
    { duration: '10s', target: 0 },
  ],

  thresholds: {
    'http_req_duration': ['p(95)<2000'],
    'http_req_failed': ['rate<0.01'],
    'checks': ['rate>0.95'],
  },
};

export default function () {

  // PASUL 1 - LOGIN
  const loginResponse = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify(USER),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  const loginOk = check(loginResponse, {
    'Login status 201': (r) => r.status === 201,
    'Token primit': (r) => {
      try {
        return typeof r.json('token') === 'string'
          && r.json('token').length > 0;
      } catch (e) {
        return false;
      }
    },
  });

  // Daca autentificarea esueaza, nu continuam.
  if (!loginOk) {
    console.error(`Login failed: ${loginResponse.status}`);
    return;
  }

  // PASUL 2 - SALVAM TOKEN-UL
  const token = loginResponse.json('token');

  // PASUL 3 - FOLOSIM TOKEN-UL
  const params = {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  };

  const productsResponse = http.get(
    `${BASE_URL}/products`,
    params
  );

  // PASUL 4 - VERIFICAM RASPUNSUL
  check(productsResponse, {
    'Products status 200': (r) => r.status === 200,
    'Products response is array': (r) =>
      Array.isArray(r.json()),
    'Products list is not empty': (r) =>
      Array.isArray(r.json()) && r.json().length > 0,
  });

  sleep(1);
}
