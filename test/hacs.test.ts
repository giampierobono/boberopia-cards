import { readFileSync } from 'node:fs';

import { expect, it } from 'vitest';

import config from '../vite.config';

it('hacs.json matches the bundle name', () => {
  const hacs = JSON.parse(readFileSync('hacs.json', 'utf8')) as { filename: string };
  expect(hacs).toEqual({
    name: 'Boberopia Cards',
    filename: 'boberopia-cards.js',
    render_readme: true,
    homeassistant: '2025.5.0',
  });
  const lib = config.build?.lib;
  const fileName = lib && typeof lib === 'object' ? lib.fileName : undefined;
  expect(typeof fileName === 'function' ? fileName('es', 'index') : fileName).toBe(hacs.filename);
});
