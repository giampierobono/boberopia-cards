// The creature census: mounts every `custom:boberopia-*` card of some dashboard views in
// happy-dom and counts which creatures render whole (a resident, `.peek[data-creature]`) and
// which only as heads (any other `[data-creature]`). Run it through `npm run census`.
import '../src/index';

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import type { HassEntity, HomeAssistant } from 'bober-core/types';
import { parse } from 'yaml';

import { allCreatures } from '../src/creatures/registry';

export interface ViewCensus {
  file: string;
  whole: Record<string, number>;
  heads: Record<string, number>;
}

export interface MountFailure {
  file: string;
  type: string;
  message: string;
}

export interface CensusResult {
  views: ViewCensus[];
  /** Cards that did not mount, an unknown `custom:boberopia-*` tag included. */
  failures: MountFailure[];
  /** Roster ids that are never whole in any view. */
  missing: string[];
}

interface CardElement extends HTMLElement {
  setConfig(config: unknown): void;
  hass?: HomeAssistant;
  updateComplete: Promise<boolean>;
}

const MAX_INCLUDE_DEPTH = 10;

/** Parses a YAML file; `!include` is resolved relative to the file, other tags become empty. */
function loadYaml(path: string, depth = 0): unknown {
  if (depth > MAX_INCLUDE_DEPTH) throw new Error('!include nests too deeply (a loop?)');
  const base = dirname(path);
  return parse(readFileSync(path, 'utf8'), {
    merge: true,
    customTags: [
      {
        tag: '!include',
        resolve: (file: string) => loadYaml(resolve(base, file), depth + 1),
      },
      { tag: '!secret', resolve: () => '' },
      { tag: '!input', resolve: () => '' },
      { tag: '!env_var', resolve: () => '' },
    ],
  }) as unknown;
}

/** Every Boberopia card config in a view, in document order. */
function boberopiaCards(node: unknown, found: Record<string, unknown>[] = []) {
  if (Array.isArray(node)) {
    node.forEach((n) => boberopiaCards(n, found));
  } else if (typeof node === 'object' && node !== null) {
    const obj = node as Record<string, unknown>;
    if (typeof obj.type === 'string' && obj.type.startsWith('custom:boberopia-')) found.push(obj);
    for (const [key, value] of Object.entries(obj)) {
      if (key !== 'view_layout') boberopiaCards(value, found);
    }
  }
  return found;
}

const tick = () => new Promise<void>((r) => setTimeout(r, 0));

const bump = (counts: Record<string, number>, id: string) => {
  counts[id] = (counts[id] ?? 0) + 1;
};

async function mount(config: Record<string, unknown>, hass: HomeAssistant, view: ViewCensus) {
  const tag = (config.type as string).slice('custom:'.length);
  if (!customElements.get(tag)) throw new Error('unknown card type');
  const el = document.createElement(tag) as CardElement;
  try {
    el.setConfig(config);
    el.hass = hass;
    document.body.appendChild(el);
    await el.updateComplete;
    await tick();
    await el.updateComplete;
    const root = el.shadowRoot;
    root?.querySelectorAll<HTMLElement>('.peek[data-creature]').forEach((p) => {
      bump(view.whole, p.dataset.creature ?? '');
    });
    root?.querySelectorAll<HTMLElement>('[data-creature]:not(.peek)').forEach((p) => {
      bump(view.heads, p.dataset.creature ?? '');
    });
  } finally {
    el.remove();
  }
}

/**
 * Counts whole and head creatures per view file in `viewsDir` (YAML files, minus `skip`).
 * A card that fails to mount is recorded in `failures`, so one broken card never hides the rest.
 */
export async function census(
  viewsDir: string,
  states: HassEntity[],
  skip: string[] = [],
): Promise<CensusResult> {
  const hass = {
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    callService: () => Promise.resolve(undefined),
    locale: { language: 'en', number_format: 'language', time_format: 'language' },
    connection: { subscribeMessage: () => Promise.resolve(() => undefined) },
    themes: {},
    user: { is_admin: true },
  } as unknown as HomeAssistant;

  const views: ViewCensus[] = [];
  const failures: MountFailure[] = [];
  const files = readdirSync(viewsDir)
    .filter((f) => /\.ya?ml$/.test(f) && !skip.includes(f))
    .sort();
  for (const file of files) {
    const view: ViewCensus = { file, whole: {}, heads: {} };
    for (const config of boberopiaCards(loadYaml(resolve(viewsDir, file)))) {
      try {
        await mount(config, hass, view);
      } catch (error) {
        failures.push({
          file,
          type: String(config.type),
          message: error instanceof Error ? error.message : String(error),
        });
      }
    }
    views.push(view);
  }
  const whole = new Set(views.flatMap((v) => Object.keys(v.whole)));
  const missing = allCreatures()
    .map((c) => c.id)
    .filter((id) => !whole.has(id));
  return { views, failures, missing };
}

/** The report lines for a result, ending in the `whole: k/n` summary. */
export function formatCensus(result: CensusResult): string[] {
  const fmt = (m: Record<string, number>) =>
    Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .map(([id, n]) => `${id}×${String(n)}`)
      .join(' ') || '-';
  const total = allCreatures().length;
  const lines = result.views.flatMap((v) => [
    v.file,
    `  WHOLE: ${fmt(v.whole)}`,
    `  heads: ${fmt(v.heads)}`,
  ]);
  if (!result.views.length) lines.push('! no views found');
  for (const f of result.failures) lines.push(`! mount failed: ${f.file} ${f.type}: ${f.message}`);
  lines.push(`whole: ${String(total - result.missing.length)}/${String(total)}`);
  if (result.missing.length) lines.push(`never whole: ${result.missing.join(' ')}`);
  return lines;
}
