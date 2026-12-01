/** Text with a capital first letter; the rest stays as it is. */
export const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * A Home Assistant machine value in sentence case: underscores as spaces, trimmed, a capital
 * first letter (`not_home` is `Not home`).
 */
export const sentence = (s: string): string => capitalize(s.replace(/_/g, ' ').trim());

/** A count and its noun, with an `s` unless the count is 1: `1 event`, `3 events`. */
export const plural = (n: number, word: string): string => `${n} ${word}${n === 1 ? '' : 's'}`;
