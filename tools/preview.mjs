#!/usr/bin/env node
// Saves preview.local.yaml (git-ignored, the author's real card configs) into
// the admin-only "Boberopia" dashboard at /boberopia-preview on the author's
// Home Assistant. Needs HA_URL and HA_TOKEN. No other dashboard is ever touched:
// every message goes through guardMessage, which allows only reads and writes
// aimed at boberopia-preview.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

import { parse } from 'yaml';

import { connectHa } from './ha.mjs';
import { describeUrl, errorText } from './safety.mjs';

/** @typedef {{ type: string } & Record<string, any>} HaMessage */
/** @typedef {(msg: HaMessage) => Promise<any>} Send */
/** @typedef {{ sendMessagePromise: Send, close: () => void }} Connection */

/** The one dashboard this tool may create or write. */
export const PREVIEW_URL_PATH = 'boberopia-preview';

/** The dashboard settings the preview must always have. */
const SETTINGS = Object.freeze({
  title: 'Boberopia',
  icon: 'mdi:flower',
  require_admin: true,
  show_in_sidebar: true,
});

/** @returns {object} the `lovelace/dashboards/create` payload */
export function buildDashboardRequest() {
  return {
    type: 'lovelace/dashboards/create',
    url_path: PREVIEW_URL_PATH,
    ...SETTINGS,
    mode: 'storage',
  };
}

/**
 * Throws unless the url_path is exactly the preview dashboard.
 * @param {unknown} urlPath
 */
export function assertSafeTarget(urlPath) {
  if (urlPath !== PREVIEW_URL_PATH) {
    throw new Error(`refusing to touch dashboard ${JSON.stringify(urlPath)}`);
  }
}

/** @param {unknown} v @returns {v is Record<string, any>} */
const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Checks one card and the cards nested inside it (stacks, grids, conditionals).
 * @param {unknown} card
 * @param {string} where
 */
function checkCard(card, where) {
  if (!isObject(card) || typeof card.type !== 'string' || card.type === '') {
    throw new Error(`${where}: every card needs a type`);
  }
  const { type } = card;
  if (type.startsWith('custom:bober-terminal-')) {
    throw new Error(`${where}: ${type} is a bober-terminal card; rename it to custom:boberopia-*`);
  }
  if (Array.isArray(card.cards)) card.cards.forEach((c, i) => checkCard(c, `${where}.cards[${i}]`));
  if (card.card !== undefined) checkCard(card.card, `${where}.card`);
}

/**
 * Checks the preview document: views, each with a `cards` list, a `sections` list whose
 * sections have `cards`, or both. Every card type is allowed except a leftover
 * `custom:bober-terminal-*`, which would load the terminal set instead.
 * @param {unknown} doc
 */
export function validatePreview(doc) {
  if (!isObject(doc) || !Array.isArray(doc.views) || doc.views.length === 0) {
    throw new Error('the preview needs a non-empty views list');
  }
  doc.views.forEach((view, v) => {
    const hasCards = isObject(view) && Array.isArray(view.cards);
    const hasSections = isObject(view) && Array.isArray(view.sections);
    if (!hasCards && !hasSections) {
      throw new Error(`views[${v}]: needs a cards or sections list`);
    }
    if (hasCards) view.cards.forEach((c, i) => checkCard(c, `views[${v}].cards[${i}]`));
    if (hasSections) {
      view.sections.forEach((section, s) => {
        const where = `views[${v}].sections[${s}]`;
        if (!isObject(section) || !Array.isArray(section.cards)) {
          throw new Error(`${where}: needs a cards list`);
        }
        section.cards.forEach((c, i) => checkCard(c, `${where}.cards[${i}]`));
      });
    }
  });
}

/** @param {Record<string, any>} msg */
const hasSettings = (msg) => Object.entries(SETTINGS).every(([k, v]) => msg[k] === v);

/**
 * The allowlist every outgoing message must pass.
 * @param {unknown} msg
 * @param {string} [previewId] id of the existing preview dashboard, for updates
 */
export function guardMessage(msg, previewId) {
  if (!isObject(msg)) throw new Error('refusing a malformed message');
  switch (msg.type) {
    case 'lovelace/dashboards/list':
      return;
    case 'lovelace/dashboards/create':
      assertSafeTarget(msg.url_path);
      if (msg.mode !== 'storage' || !hasSettings(msg)) {
        throw new Error('refusing a preview dashboard that is not admin-only storage');
      }
      return;
    case 'lovelace/dashboards/update':
      if (previewId === undefined || msg.dashboard_id !== previewId) {
        throw new Error('refusing to update a dashboard other than the preview');
      }
      if (!hasSettings(msg)) throw new Error('refusing to make the preview not admin-only');
      return;
    case 'lovelace/config/save':
      assertSafeTarget(msg.url_path);
      return;
    default:
      throw new Error(`refusing message type ${JSON.stringify(msg.type)}`);
  }
}

/**
 * Makes sure the preview dashboard exists with the right settings, then saves the document.
 * @param {{ doc: any, send: Send }} opts
 * @returns {Promise<{ dashboard: 'created' | 'updated' | 'unchanged', views: number }>}
 */
export async function runPreview({ doc, send }) {
  validatePreview(doc);
  let previewId;
  /** @type {Send} */
  const guarded = (msg) => {
    guardMessage(msg, previewId);
    return send(msg);
  };

  const dashboards = await guarded({ type: 'lovelace/dashboards/list' });
  const ours = (Array.isArray(dashboards) ? dashboards : []).find(
    (d) => d.url_path === PREVIEW_URL_PATH,
  );

  let dashboard = 'unchanged';
  if (!ours) {
    await guarded(buildDashboardRequest());
    dashboard = 'created';
  } else {
    if (ours.mode !== 'storage') {
      throw new Error(`${PREVIEW_URL_PATH} exists but is not a storage-mode dashboard`);
    }
    previewId = ours.id;
    if (!hasSettings(ours)) {
      await guarded({ type: 'lovelace/dashboards/update', dashboard_id: ours.id, ...SETTINGS });
      dashboard = 'updated';
    }
  }

  await guarded({ type: 'lovelace/config/save', url_path: PREVIEW_URL_PATH, config: doc });
  return { dashboard, views: doc.views.length };
}

const PREVIEW_FILE = new URL('../preview.local.yaml', import.meta.url);

/**
 * The command line entry point, with its I/O injected for tests.
 * @param {{
 *   env?: Record<string, string | undefined>,
 *   connect?: (url: string, token: string) => Promise<Connection>,
 *   readText?: () => string,
 *   out?: (s: string) => void,
 *   err?: (s: string) => void,
 * }} [io]
 * @returns {Promise<number>} the exit code
 */
export async function main({
  env = process.env,
  connect = connectHa,
  readText = () => readFileSync(PREVIEW_FILE, 'utf8'),
  out = (s) => console.log(s),
  err = (s) => console.error(s),
} = {}) {
  const { HA_URL, HA_TOKEN } = env;
  if (!HA_URL || !HA_TOKEN) {
    err('preview: HA_URL and HA_TOKEN must be set (see .env.example).');
    return 1;
  }

  let doc;
  try {
    doc = parse(readText());
    validatePreview(doc);
  } catch (e) {
    const missing = isObject(e) && e.code === 'ENOENT';
    err(
      missing
        ? 'preview: preview.local.yaml not found; copy preview.example.yaml and fill in your entities.'
        : `preview: preview.local.yaml refused: ${errorText(e, HA_TOKEN)}`,
    );
    return 1;
  }

  let conn;
  try {
    conn = await connect(HA_URL, HA_TOKEN);
  } catch (e) {
    err(`preview: cannot connect to ${describeUrl(HA_URL)} (${errorText(e, HA_TOKEN)}).`);
    return 1;
  }

  try {
    const result = await runPreview({ doc, send: (m) => conn.sendMessagePromise(m) });
    out(
      `preview: dashboard ${result.dashboard}, saved ${result.views} view(s) to /${PREVIEW_URL_PATH}`,
    );
    return 0;
  } catch (e) {
    err(`preview: failed: ${errorText(e, HA_TOKEN)}`);
    return 1;
  } finally {
    conn.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main();
}
