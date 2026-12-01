/** Guards shared by the dev tools: they must never touch the terminal's files or leak the token. */
import { realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, isAbsolute, join } from 'node:path';

/** The only folder name a deploy target may have. */
export const TARGET_NAME = 'boberopia';

/**
 * Checks a deploy target and returns it without a trailing slash. It must be an
 * absolute folder named `boberopia`, never `/` or the home folder, with no `..`
 * segment and no `bober-terminal` anywhere in its path.
 * @param {unknown} dir
 * @param {{ home?: string }} [opts]
 * @returns {string}
 */
export function assertSafeDir(dir, { home = homedir() } = {}) {
  if (typeof dir !== 'string' || dir.trim() === '') {
    throw new Error('the target folder is not set');
  }
  const clean = dir.length > 1 ? dir.replace(/\/+$/, '') : dir;
  if (!isAbsolute(clean)) throw new Error('the target folder must be an absolute path');
  if (clean === '/' || clean === home.replace(/\/+$/, '')) {
    throw new Error('the target folder must not be / or the home folder');
  }
  const parts = clean.split('/');
  if (parts.includes('..') || parts.includes('.')) {
    throw new Error('the target folder must not contain . or .. segments');
  }
  if (parts.some((p) => p.includes('bober-terminal'))) {
    throw new Error('the target folder must not be inside a bober-terminal folder');
  }
  if (basename(clean) !== TARGET_NAME) {
    throw new Error(`the target folder must be named ${TARGET_NAME}`);
  }
  return clean;
}

/**
 * Resolves symlinks in the deepest existing part of a path, keeping the rest,
 * so a folder that does not exist yet is still checked through its parents.
 * @param {string} dir
 * @returns {string}
 */
export function resolveReal(dir) {
  const rest = [];
  let cur = dir;
  for (;;) {
    try {
      return join(realpathSync(cur), ...rest.reverse());
    } catch {
      const parent = dirname(cur);
      if (parent === cur) return dir;
      rest.push(basename(cur));
      cur = parent;
    }
  }
}

/**
 * Replaces every occurrence of a secret with `***`.
 * @param {string} text
 * @param {string | undefined} secret
 * @returns {string}
 */
export function redact(text, secret) {
  return secret ? text.split(secret).join('***') : text;
}

/**
 * Describes a URL for a log line: scheme, host and path only.
 * @param {string} url
 * @returns {string}
 */
export function describeUrl(url) {
  try {
    const u = new URL(url);
    return `${u.protocol}//${u.host}${u.pathname === '/' ? '' : u.pathname}`;
  } catch {
    return '<invalid url>';
  }
}

/**
 * Turns any thrown value into a log-safe message.
 * @param {unknown} err
 * @param {string | undefined} secret
 * @returns {string}
 */
export function errorText(err, secret) {
  let text;
  if (err instanceof Error) text = err.message;
  else if (err && typeof err === 'object' && 'message' in err) text = String(err.message);
  else if (typeof err === 'number') text = `error code ${err}`;
  else text = String(err);
  return redact(text, secret);
}
