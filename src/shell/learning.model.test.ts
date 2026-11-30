import fc from 'fast-check';
import { floorOf, updateLearning } from './learning';
import { ATTRIBUTE_KEYS, DEFAULT_ATTRIBUTES, type LearningAttributes } from '../sim/learning';
import type { SimulationDebriefPayload } from '../sim/payload';

describe('Dog Learning Model-Based Testing (fast-check)', () => {
  const attributeValueArb = fc.double({ min: 0, max: 1, noNaN: true });
  const attributesArb: fc.Arbitrary<LearningAttributes> = fc.record({
    reconnectionLatency: attributeValueArb,
    reactivityThreshold: attributeValueArb,
    followChance: attributeValueArb,
    checkInFrequency: attributeValueArb,
  });

  const payloadArb: fc.Arbitrary<SimulationDebriefPayload> = fc.record({
    durationSeconds: fc.double({ min: 1, max: 600, noNaN: true }),
    slackPercentage: fc.double({ min: 0, max: 100, noNaN: true }),
    tautPercentage: fc.double({ min: 0, max: 100, noNaN: true }),
    pullPercentage: fc.double({ min: 0, max: 100, noNaN: true }),
    markerAccuracyMs: fc.option(fc.double({ min: 0, max: 3000, noNaN: true }), { nil: undefined }),
    markerHits: fc.integer({ min: 0, max: 20 }),
    markerMisses: fc.integer({ min: 0, max: 20 }),
    reactiveMarkers: fc.integer({ min: 0, max: 10 }),
    missedOpportunities: fc.integer({ min: 0, max: 10 }),
    checkInHits: fc.integer({ min: 0, max: 20 }),
    followMarks: fc.integer({ min: 0, max: 20 }),
    posteSuccesses: fc.integer({ min: 0, max: 10 }),
    harshStops: fc.integer({ min: 0, max: 10 }),
    peakArousalScore: fc.double({ min: 0, max: 100, noNaN: true }),
    calmEncounters: fc.constant({}),
    marksUsed: fc.integer({ min: 0, max: 20 }),
    markBudget: fc.integer({ min: 0, max: 20 }),
    seed: fc.integer(),
    sintoniaTimeSeconds: fc.double({ min: 0, max: 600, noNaN: true }),
    goSniffs: fc.integer({ min: 0, max: 10 }),
    handlingScore: fc.integer({ min: 0, max: 1000 }),
    configVersion: fc.constant('bundled'),
  });

  it('all attributes strictly remain clamped within [0, 1] and never NaN', () => {
    fc.assert(
      fc.property(attributesArb, payloadArb, (initial, payload) => {
        const next = updateLearning(initial, payload);
        for (const key of ATTRIBUTE_KEYS) {
          expect(Number.isFinite(next[key])).toBe(true);
          expect(Number.isNaN(next[key])).toBe(false);
          expect(next[key]).toBeGreaterThanOrEqual(0);
          expect(next[key]).toBeLessThanOrEqual(1);
        }
      }),
      { numRuns: 200 }
    );
  });

  it('milestone floors are permanently locked: an attribute never falls below floorOf(previous)', () => {
    fc.assert(
      fc.property(attributesArb, payloadArb, (initial, payload) => {
        const next = updateLearning(initial, payload);
        for (const key of ATTRIBUTE_KEYS) {
          const expectedFloor = floorOf(initial[key]);
          expect(next[key]).toBeGreaterThanOrEqual(expectedFloor - 1e-9);
        }
      }),
      { numRuns: 200 }
    );
  });

  it('calm non-pulling stages with no encounters preserve learning attributes identically', () => {
    const neutralPayloadArb = payloadArb.map((p) => ({
      ...p,
      pullPercentage: 0,
      markerHits: 0,
      markerMisses: 0,
      reactiveMarkers: 0,
      missedOpportunities: 0,
      followMarks: 0,
      checkInHits: 0,
      peakArousalScore: 0,
    }));

    fc.assert(
      fc.property(attributesArb, neutralPayloadArb, (initial, neutralPayload) => {
        const next = updateLearning(initial, neutralPayload);
        expect(next).toEqual(initial);
      }),
      { numRuns: 100 }
    );
  });

  it('simulates a random sequence of walks maintaining state invariants', () => {
    fc.assert(
      fc.property(fc.array(payloadArb, { minLength: 1, maxLength: 25 }), (walkHistory) => {
        let current = { ...DEFAULT_ATTRIBUTES };
        let highestFloors = {
          reconnectionLatency: floorOf(current.reconnectionLatency),
          reactivityThreshold: floorOf(current.reactivityThreshold),
          followChance: floorOf(current.followChance),
          checkInFrequency: floorOf(current.checkInFrequency),
        };

        for (const walk of walkHistory) {
          const next = updateLearning(current, walk);
          for (const key of ATTRIBUTE_KEYS) {
            expect(next[key]).toBeGreaterThanOrEqual(highestFloors[key] - 1e-9);
            expect(next[key]).toBeLessThanOrEqual(1);
            highestFloors[key] = Math.max(highestFloors[key], floorOf(next[key]));
          }
          current = next;
        }
      }),
      { numRuns: 100 }
    );
  });
});
