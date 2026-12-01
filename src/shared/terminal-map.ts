import { TYPE_TAGS, v } from './palette';

/*
 * The terminal card set's neon colours, read again in the Boberopia palette. A House
 * config written for the terminal (`color: '#00ff9c'`, or a `--bober-red` variable) keeps its
 * meaning here: green is fine, cyan is info, amber is warm, red needs you, dim is quiet
 * and bright is plain text.
 */

/** The terminal's colour names (`--bober-<name>`) and their default hexes. */
const TERMINAL: Readonly<Record<string, string>> = {
  green: '#00ff9c',
  cyan: '#00e5ff',
  amber: '#ffb000',
  red: '#ff3b5c',
  dim: '#4f7a66',
  bright: '#e6fff3',
  text: '#a8ffd2',
};

/** Each terminal colour name as a Boberopia colour (a Map, so `constructor` is unknown). */
const BOBEROPIA = new Map<string, string>([
  ['green', v('leafDark')],
  ['cyan', v('skyDark')],
  ['amber', TYPE_TAGS.HEAT.bg],
  ['red', v('alert')],
  ['dim', v('muted')],
  ['bright', v('ink')],
  ['text', v('ink')],
]);

const BY_HEX = new Map(Object.entries(TERMINAL).map(([name, hex]) => [hex, BOBEROPIA.get(name)]));

/** A reference to a terminal variable `--bober-<name>`, with or without a fallback after a comma. */
const TERMINAL_VAR = /^var\(\s*--bober-([a-z]+)\s*(?:,[^()]*)?\)$/;

/** A `#rgb` or `#rrggbb` colour as lowercase `#rrggbb`, or undefined. */
function longHex(value: string): string | undefined {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(value);
  if (!m) return undefined;
  const d = m[1];
  return d.length === 3 ? `#${d[0]}${d[0]}${d[1]}${d[1]}${d[2]}${d[2]}` : `#${d}`;
}

/**
 * A colour from a config, mapped from the terminal palette to Boberopia's. The terminal's
 * hexes (`#rgb` or `#rrggbb`) and references to its `--bober-*` variables match in any case; any
 * other value (`#f97316`, `red`) passes through unchanged, and `undefined` stays
 * `undefined`.
 */
export function mapTerminalColor(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const key = value.trim().toLowerCase();
  const name = TERMINAL_VAR.exec(key)?.[1];
  if (name !== undefined) return BOBEROPIA.get(name) ?? value;
  const hex = longHex(key);
  return (hex && BY_HEX.get(hex)) ?? value;
}

/**
 * The Boberopia colour for a terminal colour name (`green`, `cyan`, `amber`, `red`, `dim`,
 * `bright`, `text`), as the markup classes use it; undefined for any other name.
 */
export const terminalHue = (name: string): string | undefined => BOBEROPIA.get(name);
