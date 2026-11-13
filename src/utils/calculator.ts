import { SpyNodeData, SpyRotationPool } from '../data/warframeData';

/**
 * Calculates the expected Platinum value of a single rotation pool based on probability and market prices.
 */
export function calculateExpectedPlatForRotation(rotation: SpyRotationPool): number {
  return rotation.keyRewards.reduce((acc, curr) => {
    const val = curr.medianPlat ?? (curr as unknown as { estimatedPlat: number }).estimatedPlat ?? 0;
    return acc + (curr.chance / 100) * val;
  }, 0);
}

/**
 * Calculates the expected Platinum value of an entire run for a specific node.
 */
export function calculateExpectedPlatForNode(node: SpyNodeData, includeRotations: ('A' | 'B' | 'C')[] = ['A', 'B', 'C']): number {
  return node.rotations
    .filter(r => includeRotations.includes(r.rotation))
    .reduce((acc, r) => acc + calculateExpectedPlatForRotation(r), 0);
}

/**
 * Calculates runs required to have a given confidence level (e.g. 0.90 for 90%) of getting at least one drop.
 * Formula: n = ceil( ln(1 - confidence) / ln(1 - p) )
 */
export function calculateRunsForDropConfidence(dropChancePercent: number, confidence: number = 0.90): number {
  if (dropChancePercent <= 0 || dropChancePercent >= 100) return 1;
  const p = dropChancePercent / 100;
  return Math.ceil(Math.log(1 - confidence) / Math.log(1 - p));
}

/**
 * Compares Lua Pavlov's Fast Vault A farming vs Full Vault A+B+C farming.
 * Demonstrates mathematically why Rotation A (or A+B) can be more efficient in Plat/Hour.
 */
export function comparePavlovStrategies(pavlovNode: SpyNodeData) {
  const rotA = pavlovNode.rotations.find(r => r.rotation === 'A')!;
  const rotB = pavlovNode.rotations.find(r => r.rotation === 'B')!;
  const rotC = pavlovNode.rotations.find(r => r.rotation === 'C')!;

  const expectedPlatA = calculateExpectedPlatForRotation(rotA);
  const expectedPlatB = calculateExpectedPlatForRotation(rotB);
  const expectedPlatC = calculateExpectedPlatForRotation(rotC);

  // Time estimates in seconds (Titania + Amar teleport):
  // Vault A only: ~45s run + 20s loading/reset = 65s
  // Vault A + B: ~95s run + 20s loading/reset = 115s
  // Vault A + B + C (Full run with puzzle): ~180s run + 20s loading/reset = 200s
  const timeA = 65;
  const timeAB = 115;
  const timeABC = 200;

  const platPerMinuteA = (expectedPlatA / (timeA / 60));
  const platPerMinuteAB = ((expectedPlatA + expectedPlatB) / (timeAB / 60));
  const platPerMinuteABC = ((expectedPlatA + expectedPlatB + expectedPlatC) / (timeABC / 60));

  return {
    expectedPlatA: Number(expectedPlatA.toFixed(2)),
    expectedPlatAB: Number((expectedPlatA + expectedPlatB).toFixed(2)),
    expectedPlatABC: Number((expectedPlatA + expectedPlatB + expectedPlatC).toFixed(2)),
    platPerHourA: Math.round(platPerMinuteA * 60),
    platPerHourAB: Math.round(platPerMinuteAB * 60),
    platPerHourABC: Math.round(platPerMinuteABC * 60),
    isFastStrategyBetter: platPerMinuteAB >= platPerMinuteABC || platPerMinuteA >= (platPerMinuteABC * 0.8),
  };
}
