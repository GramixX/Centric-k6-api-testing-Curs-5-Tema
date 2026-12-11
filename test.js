import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    vus: 1000000,          // 5 utilizatori virtuali simultan
    duration: '6s', // testul durează 30 secunde
};

export default function () {
    const response = http.get('https://test.k6.io/');

    check(response, {
        'status este 200': (r) => r.status === 200,
        'raspuns sub 1 secunda': (r) => r.timings.duration < 1000,
    });

    sleep(1);
}