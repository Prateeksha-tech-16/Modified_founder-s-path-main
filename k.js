import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 5000,          // ← 50 virtual users
  duration: '2m',   // run for 2 minutes
};

export default function () {
  http.get('https://www.rekacreativelabs.com/');
  sleep(2);         // simulates ~human think time / pacing
}