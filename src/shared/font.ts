// Fredoka (SIL Open Font License 1.1), latin subset, variable weight, inlined as a data URL.
import fredoka from '@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2?inline';

let added = false;

/**
 * Registers the bundled Fredoka face with the page, once. Fonts in `document.fonts` reach
 * every shadow root, so the cards need no @font-face of their own. Any failure (no
 * FontFace support, a refused face) is swallowed: the cards keep the fallback stack.
 */
export function ensureFont(): void {
  if (added) return;
  added = true;
  try {
    document.fonts.add(new FontFace('Fredoka', `url(${fredoka})`, { weight: '300 700' }));
  } catch {
    // The fallback font stack shows.
  }
}
