// Exercitiul 3 - Thresholds care PICA intentionat (exercitiu de interpretare a rezultatelor)
// httpbin.org/delay/1 raspunde mereu dupa aprox. 1 secunda -> pragul de 800ms nu poate fi indeplinit.
// Scop: sa vedeti cum arata un raport k6 cu thresholds FAILED si sa invatati sa interpretati cauza.
// Rulare: k6 run 3-thresholds-fail-demo.js
// IMPORTANT: VUs si durata sunt intentionat mici - httpbin.org este un serviciu public, shared, folosit de multa lume.

import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 3,
  duration: '15s',
  thresholds: {
    'http_req_duration': ['p(95)<800'], // va PICA intentionat (delay-ul e ~1000ms)
    'http_req_failed': ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('https://httpbin.org/delay/1');
  check(res, {
    'status este 200': (r) => r.status === 200,
  });
  sleep(1);
}

// Dupa rulare, raspundeti la intrebari (vezi documentul de exercitii):
// 1. Care threshold a picat si de ce?
// 2. Ce valoare ar trebui sa aiba pragul ca testul sa treaca?
