import { describe, expect, it } from 'vitest';

import { capitalize, sentence } from '../src/shared/words';

describe('words', () => {
  it('capitalize raises only the first letter', () => {
    expect(capitalize('running')).toBe('Running');
    expect(capitalize('up 2 hours')).toBe('Up 2 hours');
    expect(capitalize('VPN')).toBe('VPN');
    expect(capitalize('')).toBe('');
  });

  it('sentence turns a machine value into words', () => {
    expect(sentence('not_home')).toBe('Not home');
    expect(sentence(' exited ')).toBe('Exited');
    expect(sentence('return_to_base')).toBe('Return to base');
    expect(sentence('')).toBe('');
  });
});
