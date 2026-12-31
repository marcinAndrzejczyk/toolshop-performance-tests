import { browse } from '../scenarios/browse.js';
import { purchase } from '../scenarios/purchase.js';

const steps = (levels) => [
  ...levels.flatMap((target) => [
    { duration: '1m', target },
    { duration: '90s', target },
  ]),
  { duration: '2m', target: 0 },
];

export const options = {
  scenarios: {
    browsers: {
      executor: 'ramping-vus',
      exec: 'browseCatalog',
      startVUs: 0,
      stages: steps([40, 80, 120, 160]),
      gracefulRampDown: '30s',
    },
    buyers: {
      executor: 'ramping-vus',
      exec: 'buyProduct',
      startVUs: 0,
      stages: steps([10, 20, 30, 40]),
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: 'rate<0.10', abortOnFail: true, delayAbortEval: '1m' }],
    http_req_duration: ['p(95)<2000'],
  },
};

export function browseCatalog() {
  browse();
}

export function buyProduct() {
  purchase();
}
