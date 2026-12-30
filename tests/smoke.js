import { browse } from '../scenarios/browse.js';
import { purchase } from '../scenarios/purchase.js';

export const options = {
  vus: 1,
  iterations: 3,
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0'],
  },
};

export default function () {
  browse();
  purchase();
}
