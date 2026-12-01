#!/usr/bin/env node
// Copies the built bundle into the folder Home Assistant serves as
// /local/boberopia/. Needs BOBEROPIA_DEV_TARGET, an absolute folder named
// boberopia that is not inside any bober-terminal folder.
import { copyFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { BUNDLE_NAME } from './resource-plan.mjs';
import { assertSafeDir, resolveReal } from './safety.mjs';

let target;
try {
  target = assertSafeDir(process.env.BOBEROPIA_DEV_TARGET);
  assertSafeDir(resolveReal(target));
} catch (err) {
  console.error(`deploy-dev: BOBEROPIA_DEV_TARGET refused: ${err.message} (see .env.example).`);
  process.exit(1);
}

const src = fileURLToPath(new URL(`../dist/${BUNDLE_NAME}`, import.meta.url));
try {
  await stat(src);
} catch {
  console.error(`deploy-dev: ${src} not found, run "npm run build" first.`);
  process.exit(1);
}

await mkdir(target, { recursive: true });
const dest = join(target, BUNDLE_NAME);
await copyFile(src, dest);
console.log(`deploy-dev: copied ${BUNDLE_NAME} to ${dest}`);
