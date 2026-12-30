import exec from 'k6/execution';

export const SEARCH_TERMS = ['pliers', 'hammer', 'saw', 'wrench', 'drill', 'screwdriver'];

export const BILLING = { country: 'PL', postcode: '00-001', houseNumber: '1' };

export function newUser() {
  const unique = `${exec.vu.idInTest}.${exec.vu.iterationInScenario}.${Date.now()}`;
  return {
    first_name: 'Perf',
    last_name: 'Tester',
    dob: '1990-01-01',
    email: `perf.${unique}@example.com`,
    password: `Perf!${Math.random().toString(36).slice(2, 10)}9A`,
  };
}

export function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function thinkTime(minSeconds = 1, maxSeconds = 3) {
  return minSeconds + Math.random() * (maxSeconds - minSeconds);
}
