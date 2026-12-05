/*
 * A creature walking back and forth along a card's top edge, as CSS keyframes.
 *
 * The resident (src/shared/resident.ts) puts the creature in a track across the card's
 * top, inside a box as wide as the track minus the creature. The box moves with `translateX(0…100%)`: its own-width
 * percentage is exactly the travel, so 0% is the left end and 100% the right end (the
 * parked spot). The creature faces left (its head is on the left) and flips with
 * `scaleX(-1)` to walk right. Its feet (the `creature-foot-a` and `creature-foot-b`
 * hooks of the art contract) step only while it moves.
 *
 * Every keyframe here animates transform only. The rules that use them must sit inside
 * `@media (prefers-reduced-motion: no-preference)`, as residentStyles does.
 */

/** One way of walking. */
export interface Walk {
  /** The keyframe name suffix, e.g. `happy`. */
  readonly name: string;
  /** One round trip, in seconds. */
  readonly seconds: number;
  /** Where the box is (`[percent of the cycle, x 0–100]`); holds repeat the same x. */
  readonly stops: readonly (readonly [at: number, x: number])[];
  /** When it turns (`[percent of the cycle, 1 facing left | -1 facing right]`). */
  readonly turns: readonly (readonly [at: number, face: 1 | -1])[];
  /** How long a turn takes, in seconds. */
  readonly turn: number;
  /** How long one foot stays lifted, in seconds. */
  readonly step: number;
}

/**
 * Happy: a relaxed 13s round trip. It starts parked at the right end, walks to the middle,
 * stops to look around (a glance right and back), walks on to the left end, turns, and
 * walks all the way back to rest at the right end before the next round.
 */
export const HAPPY_WALK: Walk = {
  name: 'happy',
  seconds: 13,
  stops: [
    [0, 100],
    [6, 100],
    [23.5, 50],
    [33.5, 50],
    [51, 0],
    [59, 0],
    [94, 100],
    [100, 100],
  ],
  turns: [
    [25, -1],
    [30, 1],
    [54, -1],
    [96, 1],
  ],
  turn: 0.35,
  step: 0.32,
};

/** Busy: the same path at a 5s round trip, with no stop in the middle. */
export const BUSY_WALK: Walk = {
  name: 'busy',
  seconds: 5,
  stops: [
    [0, 100],
    [4, 100],
    [46, 0],
    [54, 0],
    [96, 100],
    [100, 100],
  ],
  turns: [
    [48, -1],
    [96.4, 1],
  ],
  turn: 0.2,
  step: 0.18,
};

/** How high a lifted foot goes, in the art's px. */
const LIFT = 2;

const pct = (x: number): string => `${Number(x.toFixed(2))}%`;

const frames = (name: string, list: readonly (readonly [number, string])[]): string =>
  `@keyframes ${name} {\n${list.map(([at, t]) => `  ${pct(at)} { transform: ${t}; }`).join('\n')}\n}`;

/** The box's path: `boberopia-walk-<name>`. */
function pathFrames(w: Walk): string {
  return frames(
    `boberopia-walk-${w.name}`,
    w.stops.map(([at, x]) => [at, `translateX(${x}%)`] as const),
  );
}

/** The creature turning to face its way: `boberopia-face-<name>`. */
function faceFrames(w: Walk): string {
  const d = (w.turn / w.seconds) * 100;
  const list: [number, string][] = [[0, 'scaleX(1)']];
  let face: 1 | -1 = 1;
  for (const [at, next] of w.turns) {
    list.push([at, `scaleX(${face})`], [at + d, `scaleX(${next})`]);
    face = next;
  }
  list.push([100, `scaleX(${face})`]);
  return frames(`boberopia-face-${w.name}`, list);
}

/**
 * The feet stepping while the box moves, and resting on the ground during holds:
 * `boberopia-feet-<pair>-<name>`. Pair `a` lifts on odd steps, `b` on even ones.
 */
function feetFrames(w: Walk, pair: 'a' | 'b'): string {
  const h = (w.step / w.seconds) * 100;
  const down = 'translateY(0)';
  const up = `translateY(-${LIFT}px)`;
  const list: [number, string][] = [[0, down]];
  for (let i = 1; i < w.stops.length; i++) {
    const [a, xa] = w.stops[i - 1];
    const [b, xb] = w.stops[i];
    if (xa === xb) continue;
    const n = Math.floor((b - a) / h);
    list.push([a, down]);
    for (let k = 1; k < n; k++) {
      const lifted = pair === 'a' ? k % 2 === 1 : k % 2 === 0;
      list.push([a + k * h, lifted ? up : down]);
    }
    list.push([b, down]);
  }
  list.push([100, down]);
  return frames(`boberopia-feet-${pair}-${w.name}`, list);
}

/** All the keyframes of a walk. */
export function walkKeyframes(w: Walk): string {
  return [pathFrames(w), faceFrames(w), feetFrames(w, 'a'), feetFrames(w, 'b')].join('\n');
}
