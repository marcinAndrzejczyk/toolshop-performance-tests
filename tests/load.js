import { browse } from '../scenarios/browse.js';
import { purchase } from '../scenarios/purchase.js';

const stages = (target) => [
  { duration: '1m', target },
  { duration: '5m', target },
  { duration: '30s', target: 0 },
];

export const options = {
  scenarios: {
    browsers: {
      executor: 'ramping-vus',
      exec: 'browseCatalog',
      startVUs: 0,
      stages: stages(20),
      gracefulRampDown: '30s',
    },
    buyers: {
      executor: 'ramping-vus',
      exec: 'buyProduct',
      startVUs: 0,
      stages: stages(5),
      gracefulRampDown: '30s',
    },
  },
  thresholds: {
    http_req_failed: [
      'rate<0.01',
      { threshold: 'rate<0.05', abortOnFail: true, delayAbortEval: '1m' },
    ],
    checks: ['rate>0.99'],
    http_req_duration: ['p(95)<500', 'p(99)<1000'],
    'http_req_duration{name:POST /invoices}': ['p(95)<1500'],
  },
};

export function browseCatalog() {
  browse();
}

export function buyProduct() {
  purchase();
}
