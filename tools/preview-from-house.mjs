#!/usr/bin/env node
// Builds preview.local.yaml (git-ignored) from Home Assistant dashboard view YAML files,
// then runs the existing preview. Usage:
//   npm run preview:from -- [--keep-first] <viewsDir> <view.yaml>...
// Only two strings are rewritten: `custom:bober-terminal-` becomes `custom:boberopia-` and
// `/house-dashboard/` becomes `/boberopia-preview/`. Everything else passes through.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { parseDocument, stringify } from 'yaml';

import { main as runPreviewMain, validatePreview } from './preview.mjs';
import { errorText } from './safety.mjs';

const REWRITES = /** @type {const} */ ([
  ['custom:bober-terminal-', 'custom:boberopia-'],
  ['/house-dashboard/', '/boberopia-preview/'],
]);

const MAX_INCLUDE_DEPTH = 10;

/** @param {unknown} value @returns {unknown} */
function rewrite(value) {
  if (typeof value === 'string') {
    return REWRITES.reduce((s, [from, to]) => s.replaceAll(from, to), value);
  }
  if (Array.isArray(value)) return value.map(rewrite);
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v)]));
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
 * Reads each view YAML, resolves `!include`, rewrites the terminal names and returns a
 * dashboard config. An include may not leave the parent folder of `viewsDir`.
 * @param {string} viewsDir
 * @param {string[]} viewFiles file names relative to viewsDir
 * @param {{ readText?: (path: string) => string }} [io]
 * @returns {{ views: object[] }}
 */
export function buildPreviewFromViews(
  viewsDir,
  viewFiles,
  { readText = (p) => readFileSync(p, 'utf8') } = {},
) {
  const dir = resolve(viewsDir);
  const root = dirname(dir);
  const views = viewFiles.map((file) => {
    const view = rewrite(loadYaml(resolve(dir, file), root, readText, 0));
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
  const [viewsDir, ...files] = argv.filter((a) => a !== '--keep-first');
  if (!viewsDir || files.length === 0) {
    err('usage: preview:from -- [--keep-first] <viewsDir> <view.yaml>...');
    return 1;
  }

  let text;
  try {
    const doc = buildPreviewFromViews(viewsDir, files, { readText });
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
