import fc from 'fast-check';
import { classifyTension, leashCurve, leashPoint, tensionRatio, type TensionState } from './leash';
import { RIGID_MIN, SLACK_MAX } from './config';

describe('Leash Model-Based Invariants (fast-check)', () => {
  const coordArb = fc.double({ min: -1000, max: 1000, noNaN: true });
  const vec2Arb = fc.record({ x: coordArb, y: coordArb });
  const leashLengthArb = fc.double({ min: 0.1, max: 100, noNaN: true });

  it('tensionRatio is always finite, non-negative, and never NaN', () => {
    fc.assert(
      fc.property(vec2Arb, vec2Arb, leashLengthArb, (handler, dog, length) => {
        const ratio = tensionRatio(handler, dog, length);
        expect(Number.isFinite(ratio)).toBe(true);
        expect(ratio).toBeGreaterThanOrEqual(0);
        expect(Number.isNaN(ratio)).toBe(false);
      }),
      { numRuns: 200 }
    );
  });

  it('classifyTension strictly partitions all non-negative ratios without gaps', () => {
    fc.assert(
      fc.property(fc.double({ min: 0, max: 10, noNaN: true }), (ratio) => {
        const state: TensionState = classifyTension(ratio);
        if (ratio < SLACK_MAX) {
          expect(state).toBe('slack');
        } else if (ratio > RIGID_MIN + 1e-6) {
          expect(state).toBe('rigid');
        } else {
          expect(['taut', 'rigid']).toContain(state);
        }
      }),
      { numRuns: 200 }
    );
  });

  it('leashCurve control point z sags below or equals straight-line chord midpoint', () => {
    fc.assert(
      fc.property(vec2Arb, vec2Arb, leashLengthArb, (handler, dog, length) => {
        const curve = leashCurve(handler, dog, length);
        const midZ = (curve.start.z + curve.end.z) / 2;
        expect(Number.isFinite(curve.control.z)).toBe(true);
        expect(curve.control.z).toBeLessThanOrEqual(midZ + 1e-9);
      }),
      { numRuns: 200 }
    );
  });

  it('leashPoint produces finite coordinates for all t in [0, 1]', () => {
    fc.assert(
      fc.property(
        vec2Arb,
        vec2Arb,
        leashLengthArb,
        fc.double({ min: 0, max: 1, noNaN: true }),
        (handler, dog, length, t) => {
          const curve = leashCurve(handler, dog, length);
          const pt = leashPoint(curve, t);
          expect(Number.isFinite(pt.x)).toBe(true);
          expect(Number.isFinite(pt.y)).toBe(true);
          expect(Number.isFinite(pt.z)).toBe(true);
        }
      ),
      { numRuns: 200 }
    );
  });
});
