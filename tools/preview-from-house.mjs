#!/usr/bin/env node
// Builds preview.local.yaml (git-ignored) from Home Assistant dashboard view YAML files,
// then runs the existing preview. Usage:
//   npm run preview:from -- [--keep-first] [--from-path /my-dashboard/] <viewsDir> <view.yaml>...
// Only `custom:bober-terminal-` is rewritten, to `custom:boberopia-`, plus, with
// `--from-path`, the source dashboard's path, to `/boberopia-preview/`. Everything else
// passes through.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { parseDocument, stringify } from 'yaml';

import { main as runPreviewMain, validatePreview } from './preview.mjs';
import { errorText } from './safety.mjs';

const CARD_REWRITE = /** @type {const} */ (['custom:bober-terminal-', 'custom:boberopia-']);
const PREVIEW_PATH = '/boberopia-preview/';
const USAGE =
  'usage: preview:from -- [--keep-first] [--from-path /my-dashboard/] <viewsDir> <view.yaml>...';

/**
 * A dashboard path as `/name/`, from `name`, `/name` or `/name/`; `undefined` when empty.
 * @param {string} path
 */
function dashboardPath(path) {
  const name = path.replace(/^\/+|\/+$/g, '');
  return name ? `/${name}/` : undefined;
}

/**
 * The string rewrites: the card types, plus the source dashboard path when one is given.
 * @param {string | undefined} fromPath
 * @returns {(readonly [string, string])[]}
 */
function rewritesFor(fromPath) {
  const from = fromPath === undefined ? undefined : dashboardPath(fromPath);
  return from ? [CARD_REWRITE, [from, PREVIEW_PATH]] : [CARD_REWRITE];
}

const MAX_INCLUDE_DEPTH = 10;

/**
 * @param {unknown} value
 * @param {(readonly [string, string])[]} rewrites
 * @returns {unknown}
 */
function rewrite(value, rewrites) {
  if (typeof value === 'string') {
    return rewrites.reduce((s, [from, to]) => s.replaceAll(from, to), value);
  }
  if (Array.isArray(value)) return value.map((v) => rewrite(v, rewrites));
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v, rewrites)]));
  }
  return value;
}

/**
 * @param {string} path
 * @param {string} root files must stay inside this folder
 * @param {(path: string) => string} readText
 * @param {number} depth
 * @returns {unknown}
 */
function loadYaml(path, root, readText, depth) {
  const rel = relative(root, path);
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`refusing ${JSON.stringify(path)}: it is outside ${JSON.stringify(root)}`);
  }
  if (depth > MAX_INCLUDE_DEPTH) throw new Error('!include nests too deeply (a loop?)');
  const base = dirname(path);
  const doc = parseDocument(readText(path), {
    customTags: [
      {
        tag: '!include',
        resolve: (/** @type {string} */ file) =>
          loadYaml(resolve(base, file), root, readText, depth + 1),
      },
    ],
  });
  const problem = [...doc.errors, ...doc.warnings][0];
  if (problem) {
    // An unknown tag such as !secret or !input is only a warning in `yaml`; never drop it.
    throw new Error(`${path}: ${problem.message}`);
  }
  return doc.toJS();
}

/**
 * Reads each view YAML, resolves `!include`, rewrites the terminal names (and the source
 * dashboard path `fromPath`, when given) and returns a dashboard config. An include may not
 * leave the parent folder of `viewsDir`.
 * @param {string} viewsDir
 * @param {string[]} viewFiles file names relative to viewsDir
 * @param {{ readText?: (path: string) => string, fromPath?: string }} [io]
 * @returns {{ views: object[] }}
 */
export function buildPreviewFromViews(
  viewsDir,
  viewFiles,
  { readText = (p) => readFileSync(p, 'utf8'), fromPath } = {},
) {
  const dir = resolve(viewsDir);
  const root = dirname(dir);
  const rewrites = rewritesFor(fromPath);
  const views = viewFiles.map((file) => {
    const view = rewrite(loadYaml(resolve(dir, file), root, readText, 0), rewrites);
    if (typeof view !== 'object' || view === null || Array.isArray(view)) {
      throw new Error(`${file}: a view file must hold one view`);
    }
    return view;
  });
  return { views };
}

const PREVIEW_FILE = new URL('../preview.local.yaml', import.meta.url);

/**
 * @param {string[]} argv
 * @param {{
 *   readExisting?: () => string,
 *   write?: (text: string) => void,
 *   readText?: (path: string) => string,
 *   preview?: typeof runPreviewMain,
 *   err?: (s: string) => void,
 * } & NonNullable<Parameters<typeof runPreviewMain>[0]>} [io]
 * @returns {Promise<number>}
 */
export async function run(
  argv,
  {
    readExisting = () => readFileSync(PREVIEW_FILE, 'utf8'),
    write = (text) => writeFileSync(PREVIEW_FILE, text),
    readText,
    preview = runPreviewMain,
    err = (s) => console.error(s),
    ...previewIo
  } = {},
) {
  const keepFirst = argv.includes('--keep-first');
  const rest = argv.filter((a) => a !== '--keep-first');
  const at = rest.indexOf('--from-path');
  let fromPath;
  if (at >= 0) {
    fromPath = rest[at + 1];
    rest.splice(at, 2);
    if (!fromPath || fromPath.startsWith('--') || !dashboardPath(fromPath)) {
      err(`preview:from: --from-path needs a dashboard path\n${USAGE}`);
      return 1;
    }
  }
  const [viewsDir, ...files] = rest;
  if (!viewsDir || files.length === 0) {
    err(USAGE);
    return 1;
  }

  let text;
  try {
    const doc = buildPreviewFromViews(viewsDir, files, { readText, fromPath });
    if (keepFirst) {
      const first = parseDocument(readExisting()).toJS()?.views?.[0];
      if (!first) throw new Error('--keep-first: preview.local.yaml has no first view');
      doc.views.unshift(first);
    }
    validatePreview(doc);
    text = stringify(doc);
    write(text);
  } catch (e) {
    err(`preview:from: ${errorText(e, process.env.HA_TOKEN)}`);
    return 1;
  }
  return preview({ ...previewIo, readText: () => text });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await run(process.argv.slice(2));
}
