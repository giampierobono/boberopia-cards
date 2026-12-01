import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

class FakeFontFace {
  constructor(
    readonly family: string,
    readonly source: string,
    readonly descriptors: FontFaceDescriptors,
  ) {}
}

/** Sets `document.fonts` (happy-dom has none); `undefined` leaves it missing. */
function setFonts(fonts: Partial<FontFaceSet> | undefined): void {
  Object.defineProperty(document, 'fonts', { value: fonts, configurable: true });
}

/** A fresh copy of the module, so its once-per-page flag starts unset. */
async function freshEnsureFont(): Promise<() => void> {
  vi.resetModules();
  return (await import('../src/shared/font')).ensureFont;
}

describe('ensureFont', () => {
  beforeEach(() => {
    vi.stubGlobal('FontFace', FakeFontFace);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(document, 'fonts');
  });

  it('adds the bundled Fredoka face once per page', async () => {
    const add = vi.fn();
    setFonts({ add });
    const ensureFont = await freshEnsureFont();
    ensureFont();
    ensureFont();
    expect(add).toHaveBeenCalledTimes(1);
    const face = add.mock.calls[0]?.[0] as FakeFontFace;
    expect(face.family).toBe('Fredoka');
    expect(face.source).toMatch(/^url\(data:font\/woff2;base64,/);
    expect(face.descriptors).toEqual({ weight: '300 700' });
  });

  it('does not throw without document.fonts', async () => {
    setFonts(undefined);
    const ensureFont = await freshEnsureFont();
    expect(() => ensureFont()).not.toThrow();
  });

  it('does not throw when adding the face fails', async () => {
    const add = vi.fn(() => {
      throw new Error('quota');
    });
    setFonts({ add });
    const ensureFont = await freshEnsureFont();
    expect(() => ensureFont()).not.toThrow();
    expect(add).toHaveBeenCalledTimes(1);
  });

  it('does not throw without FontFace', async () => {
    vi.stubGlobal('FontFace', undefined);
    const ensureFont = await freshEnsureFont();
    expect(() => ensureFont()).not.toThrow();
  });
});
