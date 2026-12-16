import { buildPlan } from './plan';
test('plans', () => {
  expect(buildPlan([])).toEqual([]);
});
