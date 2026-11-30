import fc from 'fast-check';
import { defaultScenario, type ScenarioConfig } from './config';
import { createState, noInput, tick, type SimEvent, type SimInput, type SimState } from './sim';
import { distance } from './vec';

const STEP = defaultScenario.fixedStep;

function scenario(overrides: Partial<ScenarioConfig> = {}): ScenarioConfig {
  return { ...defaultScenario, ...overrides };
}

const nearbyDistractor = {
  ...defaultScenario.distractor,
  path: { from: { x: 3, y: -12 }, to: { x: 3, y: 12 } },
  activateAfterMeters: 0,
};

const foodDistractor = {
  ...nearbyDistractor,
  kind: 'food' as const,
  speed: 0,
  salience: 6,
  path: { from: { x: 3, y: 0 }, to: { x: 3, y: 0.0001 } },
};

const press: SimInput = { ...noInput, marker: true };
const callLetsGo: SimInput = { ...noInput, cue: true, cueType: 'lets-go' };
const callLeaveIt: SimInput = { ...noInput, cue: true, cueType: 'leave-it' };

function runUntil(state: SimState, type: SimEvent['type'], input: SimInput = noInput, maxSeconds = 30): SimEvent | undefined {
  const maxTicks = Math.round(maxSeconds / STEP);
  for (let i = 0; i < maxTicks; i++) {
    const found = tick(state, input).find((e) => e.type === type);
    if (found) return found;
  }
  return undefined;
}

function advance(state: SimState, seconds: number, input: SimInput = noInput): SimEvent[] {
  const events: SimEvent[] = [];
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i++) {
    events.push(...tick(state, input));
  }
  return events;
}

describe('Simulation Behavior Invariants (fast-check model testing)', () => {
  it('approaching a threat increases arousal and triggers fixation across arbitrary seeds', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10000 }), (seed) => {
        const s = createState(seed, scenario({ distractor: nearbyDistractor }));
        expect(s.dogMode).toBe('goal');
        expect(s.arousal).toBe(0);

        let initialDist = Infinity;
        let prevDist = Infinity;
        let prevArousal = 0;
        let fixationOccurred = false;

        for (let i = 0; i < Math.round(15 / STEP); i++) {
          const distractorPos = s.distractor.active ? s.distractor.pos : null;
          if (distractorPos) {
            const curDist = distance(s.dog, distractorPos);
            if (!Number.isFinite(initialDist)) initialDist = curDist;
            if (curDist < s.config.distractor.triggerRadius && curDist < prevDist) {
              expect(s.arousal).toBeGreaterThanOrEqual(prevArousal - 1e-6);
            }
            prevDist = curDist;
            prevArousal = s.arousal;
          }

          const events = tick(s, noInput);
          if (events.some((e) => e.type === 'fixation-start')) {
            fixationOccurred = true;
            break;
          }
        }

        expect(fixationOccurred).toBe(true);
        expect(s.dogMode).toBe('fixated');
        expect(s.arousal).toBeGreaterThanOrEqual(s.dogTraits.reactivityThreshold - 1e-6);
      }),
      { numRuns: 50 },
    );
  });

  it('calling cues distinguishes valid cues from mismatches and modulates arousal', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10000 }), (seed) => {
        // 1. Food threat: "Leave It" cleanly disengages, "Let's Go" mismatches
        const sFood = createState(
          seed,
          scenario({
            distractor: foodDistractor,
            cues: ['lets-go', 'leave-it'],
          }),
        );
        runUntil(sFood, 'fixation-start');
        expect(sFood.dogMode).toBe('fixated');

        const wrongFoodEvents = tick(sFood, callLetsGo);
        expect(wrongFoodEvents.some((e) => e.type === 'cue-mismatch')).toBe(true);
        expect(sFood.dogMode).toBe('fixated');

        const arousalBeforeFood = sFood.arousal;
        const correctFoodEvents = tick(sFood, callLeaveIt);
        expect(correctFoodEvents.some((e) => e.type === 'cue')).toBe(true);
        expect(correctFoodEvents.some((e) => e.type === 'disengagement')).toBe(true);
        expect(sFood.dogMode).toBe('holding');
        expect(sFood.arousal).toBeLessThan(arousalBeforeFood);
        expect(sFood.rewardWindow).not.toBeNull();

        // 2. Moving threat: "Leave It" mismatches, "Let's Go" succeeds and drops arousal
        const sMoving = createState(
          seed,
          scenario({
            distractor: nearbyDistractor,
            cues: ['lets-go', 'leave-it'],
          }),
        );
        runUntil(sMoving, 'fixation-start');
        expect(sMoving.dogMode).toBe('fixated');

        const wrongMovingEvents = tick(sMoving, callLeaveIt);
        expect(wrongMovingEvents.some((e) => e.type === 'cue-mismatch')).toBe(true);

        const arousalBeforeMoving = sMoving.arousal;
        const correctMovingEvents = tick(sMoving, callLetsGo);
        expect(correctMovingEvents.some((e) => e.type === 'cue')).toBe(true);
        expect(sMoving.arousal).toBeLessThan(arousalBeforeMoving);
      }),
      { numRuns: 40 },
    );
  });

  it('holding calm breaks fixation after calmSeconds and opens reward window', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10000 }), (seed) => {
        const s = createState(seed, scenario({ distractor: nearbyDistractor }));
        const fixation = runUntil(s, 'fixation-start');
        expect(fixation).toBeDefined();

        // Standing still allows calm to build up
        const disengagement = runUntil(s, 'disengagement', noInput);
        expect(disengagement).toBeDefined();
        expect(disengagement!.time - fixation!.time).toBeCloseTo(defaultScenario.calmSeconds, 1);
        expect(s.dogMode).toBe('holding');
        expect(s.rewardWindow).not.toBeNull();
        expect(s.rewardWindow!.closesAt - s.rewardWindow!.openedAt).toBeGreaterThanOrEqual(1.0);
      }),
      { numRuns: 30 },
    );
  });

  it('marking inside reward window sends dog returning; premature marking triggers reactive penalty', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10000 }),
        fc.double({ min: 0.05, max: 0.95, noNaN: true }),
        (seed, windowFraction) => {
          // A: Premature marking while fixated triggers marker-reactive penalty
          const sFixated = createState(seed, scenario({ distractor: nearbyDistractor }));
          runUntil(sFixated, 'fixation-start');
          expect(sFixated.dogMode).toBe('fixated');

          const reactiveEvents = tick(sFixated, press);
          expect(reactiveEvents.some((e) => e.type === 'marker-reactive')).toBe(true);
          expect(sFixated.telemetry.reactiveMarkers).toBe(1);
          expect(sFixated.telemetry.hitAccuraciesMs).toHaveLength(0);

          // B: Calm disengagement opens reward window, marking inside awards a hit and returns dog
          const s = createState(seed, scenario({ distractor: nearbyDistractor }));
          runUntil(s, 'disengagement', noInput);
          expect(s.dogMode).toBe('holding');
          expect(s.rewardWindow).not.toBeNull();

          const win = s.rewardWindow!;
          const winDuration = win.closesAt - win.openedAt;
          const pressDelay = winDuration * windowFraction;

          advance(s, pressDelay);
          expect(s.rewardWindow).not.toBeNull();

          const markEvents = tick(s, press);
          const hitEvent = markEvents.find((e) => e.type === 'marker-hit');
          expect(hitEvent).toBeDefined();
          expect(s.dogMode).toBe('returning');
          expect(s.rewardWindow).toBeNull();
          expect(s.telemetry.hitAccuraciesMs).toHaveLength(1);

          if (pressDelay <= 0.3) {
            expect((hitEvent as any).grade).toBe('perfect');
          } else {
            expect((hitEvent as any).grade).toBe('good');
          }
        },
      ),
      { numRuns: 40 },
    );
  });

  it('unmarked reward window expires into marker-miss and returns dog to goal mode', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10000 }), (seed) => {
        const s = createState(seed, scenario({ distractor: nearbyDistractor }));
        runUntil(s, 'disengagement', noInput);
        expect(s.dogMode).toBe('holding');

        const expireEvents = advance(s, 2.0);
        expect(expireEvents.some((e) => e.type === 'marker-miss')).toBe(true);
        expect(s.telemetry.markerMisses).toBe(1);
        expect(s.rewardWindow).toBeNull();
        expect(s.dogMode).toBe('goal');
      }),
      { numRuns: 30 },
    );
  });
});
