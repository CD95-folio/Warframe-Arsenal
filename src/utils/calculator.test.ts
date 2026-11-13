import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateExpectedPlatForRotation, calculateExpectedPlatForNode, calculateRunsForDropConfidence, comparePavlovStrategies } from './calculator';
import { SPY_NODES_DATA } from '../data/warframeData';

test('calculateExpectedPlatForRotation returns non-negative value for valid rotation', () => {
  const pavlov = SPY_NODES_DATA.find(n => n.id === 'lua-pavlov')!;
  const rotA = pavlov.rotations.find(r => r.rotation === 'A')!;
  const expected = calculateExpectedPlatForRotation(rotA);
  assert.ok(expected > 0, 'Expected plat for rotation A must be greater than 0');
});

test('calculateRunsForDropConfidence calculates statistical attempts accurately', () => {
  // Blood Rush in Pavlov Rot A is 11.28%
  // 90% confidence: 1 - (1 - 0.1128)^n >= 0.90 => n = ceil( ln(0.10) / ln(0.8872) ) = ~20 runs
  const runs = calculateRunsForDropConfidence(11.28, 0.90);
  assert.equal(runs, 20);

  // Harrow Neuroptics in Pago Rot C is 11.28% => 20 runs for 90% confidence
  const harrowRuns = calculateRunsForDropConfidence(11.28, 0.90);
  assert.equal(harrowRuns, 20);

  // 50% drop rate should take 4 runs for 90%
  const fiftyRuns = calculateRunsForDropConfidence(50, 0.90);
  assert.equal(fiftyRuns, 4);
});

test('comparePavlovStrategies verifies that fast farm yields competitive plat per hour', () => {
  const pavlov = SPY_NODES_DATA.find(n => n.id === 'lua-pavlov')!;
  const result = comparePavlovStrategies(pavlov);
  assert.ok(result.platPerHourA > 0);
  assert.ok(result.platPerHourAB > 0);
  assert.ok(result.platPerHourABC > 0);
  assert.equal(typeof result.isFastStrategyBetter, 'boolean');
});
