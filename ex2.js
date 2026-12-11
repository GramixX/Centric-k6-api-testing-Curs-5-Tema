// Exercitiul 2 - Load test cu etape (stages)
// Scop: simulam un trafic realist - crestere graduala, sarcina constanta, scadere graduala.
// Rulare: k6 run 2-load-test-stages.js

import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 10 }, // ramp-up: crestere graduala la 10 VUs
    { duration: '40s', target: 10 }, // steady state: sarcina constanta
    { duration: '10s', target: 0 },  // ramp-down: revenire la 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% din cereri sub 1000ms
    http_req_failed: ['rate<0.01'],    // sub 1% erori
  },
};

export default function () {
  const res = http.get('https://test.k6.io');
  check(res, {
    'status este 200': (r) => r.status === 200,
    'raspuns sub 1000ms': (r) => r.timings.duration < 1000,
  })
}
