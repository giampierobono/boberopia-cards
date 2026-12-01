import type { Mood } from './types';

/** States in which a device is up and doing its thing. */
const HAPPY = new Set(['on', 'open', 'playing', 'cleaning', 'heat', 'cool', 'auto']);
/** States in which there is no device to talk to. */
const OFFLINE = new Set(['unavailable', 'unknown']);

/**
 * The mood for an entity state. In order: a missing, unavailable or unknown state is
 * offline; then `attention` is worried; then `active` (e.g. a moving cover) is busy;
 * then the "up and running" states are happy; anything else is asleep.
 */
export function moodForState(
  state: string | undefined,
  o: { attention?: boolean; active?: boolean } = {},
): Mood {
  if (state === undefined || OFFLINE.has(state)) return 'offline';
  if (o.attention) return 'worried';
  if (o.active) return 'busy';
  return HAPPY.has(state) ? 'happy' : 'asleep';
}
