import { describe, expect, it } from 'vitest';

import { BUSY_WALK, HAPPY_WALK, type Walk, walkKeyframes } from '../src/creatures/walk';

/** The `[percent, transform]` stops of one named keyframes block. */
function stops(css: string, name: string): [number, string][] {
  const at = css.indexOf(`@keyframes ${name} {`);
  expect(at, name).toBeGreaterThanOrEqual(0);
  const body = css.slice(at, css.indexOf('\n}', at));
  return [...body.matchAll(/([\d.]+)% \{ transform: ([^;]+); \}/g)].map((m) => [
    Number(m[1]),
    m[2],
  ]);
}

describe.each([HAPPY_WALK, BUSY_WALK])('the $name walk', (w: Walk) => {
  const css = walkKeyframes(w);

  it('starts and ends parked at the right end, facing left', () => {
    const path = stops(css, `boberopia-walk-${w.name}`);
    expect(path[0]).toEqual([0, 'translateX(100%)']);
    expect(path[path.length - 1]).toEqual([100, 'translateX(100%)']);
    expect(path.map(([, t]) => t)).toContain('translateX(0%)');
    const face = stops(css, `boberopia-face-${w.name}`);
    expect(face[0]).toEqual([0, 'scaleX(1)']);
    expect(face[face.length - 1]).toEqual([100, 'scaleX(1)']);
  });

  it('faces the way it walks', () => {
    const face = stops(css, `boberopia-face-${w.name}`);
    const facing = (t: number) => {
      let f = face[0][1];
      for (const [at, v] of face) if (at <= t) f = v;
      return f;
    };
    for (let i = 1; i < w.stops.length; i++) {
      const [a, xa] = w.stops[i - 1];
      const [b, xb] = w.stops[i];
      if (xa === xb) continue;
      expect(facing((a + b) / 2), `${a}–${b}`).toBe(xb < xa ? 'scaleX(1)' : 'scaleX(-1)');
    }
  });

  it('steps its feet only while it moves, and stays on the ground in holds', () => {
    for (const pair of ['a', 'b']) {
      const feet = stops(css, `boberopia-feet-${pair}-${w.name}`);
      const lifted = feet.filter(([, t]) => t === 'translateY(-2px)');
      expect(lifted.length).toBeGreaterThan(4);
      for (const [at] of lifted) {
        const leg = w.stops.findIndex(([s], i) => i > 0 && s >= at);
        expect(w.stops[leg - 1][1], `${pair} at ${at}%`).not.toBe(w.stops[leg][1]);
      }
    }
  });

  it('animates transform only', () => {
    expect([...css.matchAll(/\{ ([\w-]+):/g)].map((m) => m[1])).toSatisfy((p: string[]) =>
      p.every((x) => x === 'transform'),
    );
  });
});

describe('walk speeds', () => {
  it('happy is a relaxed 13s round trip with a stop in the middle; busy a quick 5s one', () => {
    expect(HAPPY_WALK.seconds).toBe(13);
    expect(BUSY_WALK.seconds).toBe(5);
    const midHold = (w: Walk) =>
      w.stops.some(([, x], i) => i > 0 && x === 50 && w.stops[i - 1][1] === 50);
    expect(midHold(HAPPY_WALK)).toBe(true);
    expect(midHold(BUSY_WALK)).toBe(false);
  });
});

describe('walk keyframes names', () => {
  it('names the path, the facing and the two generic foot pairs of each walk', () => {
    for (const w of [HAPPY_WALK, BUSY_WALK]) {
      const names = [...walkKeyframes(w).matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]);
      expect(names).toEqual([
        `boberopia-walk-${w.name}`,
        `boberopia-face-${w.name}`,
        `boberopia-feet-a-${w.name}`,
        `boberopia-feet-b-${w.name}`,
      ]);
    }
  });
});
