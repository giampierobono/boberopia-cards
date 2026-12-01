/**
 * The Boberopia palette. Each colour is a theme variable (`--boberopia-<token>`, kebab case)
 * with the fixed hex of the approved look as its fallback, so a card looks right with no
 * theme at all and a theme can still retint it.
 */

const HEX = {
  // The brick card and its text.
  card: '#FFF8EC',
  outline: '#5A4636',
  ink: '#4A3828',
  muted: '#8A7462',
  // The mint page with its white studs.
  page: '#C6E8C4',
  // Button fills.
  mint: '#BDE7C8',
  peach: '#FFCBA8',
  butter: '#FFE08A',
  beige: '#E6D8C3',
  cream: '#FFF8EC',
  // Energy bar fills: fine, keep an eye, needs you.
  fine: '#7FC77F',
  watch: '#F2C94C',
  alert: '#E8655A',
  // Garden decorations: sky, window wood, leaves and the creatures' blush.
  sky: '#A9DCF5',
  skyLight: '#E4F6FD',
  // A deep sky blue that reads on cream (4.1:1): the terminal's cyan text and icons.
  skyDark: '#2F7FB5',
  wood: '#C8956A',
  leaf: '#C8E6A0',
  leafDark: '#B5DC8A',
  // Readable inks on cream (at least 3:1): the terminal's green and amber text and icons.
  leafInk: '#3F8A3D',
  heatInk: '#C25E22',
  cheek: '#FF9FA8',
  petal: '#FFB7C5',
} as const;

export type PaletteToken = keyof typeof HEX;

export interface PaletteEntry {
  /** The theme variable, e.g. `--boberopia-sky-light`. */
  readonly cssVar: string;
  /** The default colour, a 6-digit hex. */
  readonly fallback: string;
}

const kebab = (token: string): string => token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export const PALETTE: Readonly<Record<PaletteToken, PaletteEntry>> = Object.freeze(
  Object.fromEntries(
    Object.entries(HEX).map(([token, fallback]) => [
      token,
      Object.freeze({ cssVar: `--boberopia-${kebab(token)}`, fallback }),
    ]),
  ) as Record<PaletteToken, PaletteEntry>,
);

/** A token as CSS: a reference to its `--boberopia-*` variable, with its hex as fallback. */
export function v(token: PaletteToken): string {
  const { cssVar, fallback } = PALETTE[token];
  return `var(${cssVar}, ${fallback})`;
}

export type TypeTag = 'HEAT' | 'WATER' | 'LEAF' | 'SPARK' | 'STONE';

/** Type tag pill colours. SPARK's yellow takes ink text; the others take white. */
export const TYPE_TAGS: Readonly<Record<TypeTag, { readonly bg: string; readonly text: string }>> =
  Object.freeze({
    HEAT: { bg: '#F08A4B', text: '#FFFFFF' },
    WATER: { bg: '#4FA3D9', text: '#FFFFFF' },
    LEAF: { bg: '#6CB86A', text: '#FFFFFF' },
    SPARK: { bg: '#F2C94C', text: HEX.ink },
    STONE: { bg: '#A0784F', text: '#FFFFFF' },
  });

export type EnergyLevel = 'fine' | 'watch' | 'alert' | 'off';

/** The energy bar fill for each level; `off` is the dusty beige of an idle device. */
export const LEVEL_FILL: Readonly<Record<EnergyLevel, string>> = Object.freeze({
  fine: v('fine'),
  watch: v('watch'),
  alert: v('alert'),
  off: v('beige'),
});

/**
 * The energy level of each core level (`ok`, `warn`, `bad`, `off`): fine, keep an eye, needs
 * you, and an empty beige bar without a value.
 */
export const CORE_LEVEL_ENERGY: Readonly<Record<'ok' | 'warn' | 'bad' | 'off', EnergyLevel>> =
  Object.freeze({ ok: 'fine', warn: 'watch', bad: 'alert', off: 'off' });
