import { describe, expect, it } from 'vitest';

import { moodForState } from '../src/creatures/mood';

describe('moodForState', () => {
  it('is offline when the state is missing, unavailable or unknown', () => {
    expect(moodForState(undefined)).toBe('offline');
    expect(moodForState('unavailable')).toBe('offline');
    expect(moodForState('unknown')).toBe('offline');
  });

  it('lets offline win over attention and activity', () => {
    expect(moodForState('unavailable', { attention: true })).toBe('offline');
    expect(moodForState(undefined, { active: true })).toBe('offline');
  });

  it('is worried when the device needs attention, before activity', () => {
    expect(moodForState('on', { attention: true })).toBe('worried');
    expect(moodForState('closing', { attention: true, active: true })).toBe('worried');
  });

  it('is busy while the device is active', () => {
    expect(moodForState('closing', { active: true })).toBe('busy');
  });

  it.each(['on', 'open', 'playing', 'cleaning', 'heat', 'cool', 'auto'])(
    'is happy when %s',
    (s) => {
      expect(moodForState(s)).toBe('happy');
    },
  );

  it.each(['closed', 'off', 'idle', 'docked', ''])('is asleep when "%s"', (s) => {
    expect(moodForState(s)).toBe('asleep');
  });
});
