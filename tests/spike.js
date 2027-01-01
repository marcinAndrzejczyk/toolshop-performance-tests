import { browse } from '../scenarios/browse.js';
import { purchase } from '../scenarios/purchase.js';

const spike = (base, peak) => [
  { duration: '1m', target: base },
  { duration: '10s', target: peak },
  { duration: '1m', target: peak },
  { duration: '10s', target: base },
  { duration: '2m', target: base },
];

export const options = {
  scenarios: {
    browsers: {
      executor: 'ramping-vus',
      exec: 'browseCatalog',
      startVUs: 8,
      stages: spike(8, 160),
      gracefulRampDown: '30s',
    },
    buyers: {
      executor: 'ramping-vus',
      exec: 'buyProduct',
      startVUs: 2,
      stages: spike(2, 40),
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.05', abortOnFail: true, delayAbortEval: '30s' }],
    http_req_duration: ['p(95)<2000'],
  },
};

export function browseCatalog() {
  browse();
}

export function buyProduct() {
  purchase();
}
