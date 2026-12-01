#!/usr/bin/env node
// Copies the built bundle into the folder Home Assistant serves as
// /local/boberopia/. Needs BOBEROPIA_DEV_TARGET, an absolute folder named
// boberopia that is not inside any bober-terminal folder. Only that last
// folder is ever created: its parent must already exist.
import { copyFile, mkdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { BUNDLE_NAME } from './resource-plan.mjs';
import { assertSafeDir, resolveReal } from './safety.mjs';

/** @param {string} path @returns {Promise<boolean>} */
const isDir = (path) =>
  stat(path).then(
    (s) => s.isDirectory(),
    () => false,
  );

/**
 * Creates the target folder if needed (never its parents) and copies the bundle into it.
 * @param {{ target: string, src: string }} opts
 * @returns {Promise<string>} the copied file's path
 */
export async function deploy({ target, src }) {
  const parent = dirname(target);
  if (!(await isDir(parent))) {
    throw new Error(`the parent folder ${parent} does not exist; create it first`);
  }
  try {
    await mkdir(target);
  } catch (e) {
    if (!(e && typeof e === 'object' && 'code' in e && e.code === 'EEXIST')) throw e;
    if (!(await isDir(target))) {
      throw new Error(`${target} exists and is not a folder`, { cause: e });
    }
  }
  const dest = join(target, BUNDLE_NAME);
  await copyFile(src, dest);
  return dest;
}

/**
 * The command line entry point.
 * @param {{ env?: Record<string, string | undefined>, src?: string }} [io]
 * @returns {Promise<number>} the exit code
 */
export async function main({
  env = process.env,
  src = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', BUNDLE_NAME),
} = {}) {
  let target;
  try {
    target = assertSafeDir(env.BOBEROPIA_DEV_TARGET);
    assertSafeDir(resolveReal(target));
  } catch (err) {
    console.error(`deploy-dev: BOBEROPIA_DEV_TARGET refused: ${err.message} (see .env.example).`);
    return 1;
  }

  try {
    await stat(src);
  } catch {
    console.error(`deploy-dev: ${src} not found, run "npm run build" first.`);
    return 1;
  }

  try {
    const dest = await deploy({ target, src });
    console.log(`deploy-dev: copied ${BUNDLE_NAME} to ${dest}`);
    return 0;
  } catch (err) {
    console.error(`deploy-dev: refused: ${err.message}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main();
}
