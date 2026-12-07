import { readFileSync } from 'node:fs';

import { expect, it } from 'vitest';

import config from '../vite.config';

it('__VERSION__ in the build comes from package.json', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  expect(config.define?.__VERSION__).toBe(JSON.stringify(pkg.version));
});

it('is release 1.0.0 and announces itself with a banner', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
  expect(pkg.version).toBe('1.0.0');
  expect(readFileSync('src/index.ts', 'utf8')).toContain(
    'console.info(`BOBEROPIA-CARDS ${__VERSION__}`)',
  );
});
