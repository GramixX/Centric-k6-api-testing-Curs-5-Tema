
import http from 'k6/http';
import { sleep, check } from 'k6';

// Login Performance Test
// Endpoint: POST /auth/login

const BASE_URL = 'https://fakestoreapi.com/auth/login';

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
  const payload = JSON.stringify(USER);

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(BASE_URL, payload, params);

  // Afisam statusul si raspunsul serverului
  console.log(`Status: ${res.status} | Body: ${res.body}`);

  check(res, {
    'login status 200 sau 201': (r) =>
      r.status === 200 || r.status === 201,

    'token primit': (r) => {
      try {
        return typeof r.json('token') === 'string'
          && r.json('token').length > 0;
      } catch (e) {
        return false;
      }
    },
  });

  sleep(1);
}
