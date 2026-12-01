import { resolve } from 'node:path';

import { describe, expect, it, vi } from 'vitest';

import { buildPreviewFromViews, run } from '../tools/preview-from-house.mjs';

const viewsDir = resolve(process.cwd(), 'test/fixtures/house/views');

interface Card {
  type: string;
  [key: string]: unknown;
}
interface View {
  path: string;
  panel?: boolean;
  cards: Card[];
}

const build = (...files: string[]) => buildPreviewFromViews(viewsDir, files) as { views: View[] };

describe('buildPreviewFromViews', () => {
  it('rewrites terminal card types to boberopia', () => {
    const [view] = build('plain.yaml').views;
    expect(view.cards[1].type).toBe('custom:boberopia-tile');
  });

  it('rewrites the navigation path', () => {
    const [view] = build('plain.yaml').views;
    expect((view.cards[1].tap_action as { navigation_path: string }).navigation_path).toBe(
      '/boberopia-preview/plain',
    );
  });

  it('leaves third-party cards and layout untouched', () => {
    const [view] = build('plain.yaml').views;
    expect(view.panel).toBe(true);
    expect(view.cards[0]).toEqual({
      type: 'custom:layout-card',
      layout_type: 'custom:grid-layout',
      layout: { 'grid-template-columns': '1fr 1fr' },
    });
    expect(view.cards[2].type).toBe('custom:mushroom-entity-card');
    expect(view.cards[2].entity).toBe('light.example');
  });

  it('keeps terminal hex colours, the cards map them', () => {
    const [view] = build('plain.yaml').views;
    expect(view.cards[1].color).toBe('#00ff9c');
  });

  it('resolves an include relative to the file, then rewrites it', () => {
    const [view] = build('included.yaml').views;
    expect(view.cards[0]).toEqual({
      type: 'custom:boberopia-covers',
      rows: [{ entity: 'cover.example' }],
    });
  });

  it('refuses an include that leaves the views parent folder', () => {
    expect(() => build('escape.yaml')).toThrow(/outside/);
  });

  it('fails on an unknown custom tag instead of dropping it', () => {
    expect(() => build('tagged.yaml')).toThrow(/secret/);
  });

  it('keeps the file order', () => {
    const { views } = build('included.yaml', 'plain.yaml');
    expect(views.map((v) => v.path)).toEqual(['included', 'plain']);
  });
});

const firstWrite = (fn: { mock: { calls: string[][] } }) => fn.mock.calls[0]?.[0] ?? '';

describe('run', () => {
  const setup = (existing = 'views:\n  - title: Mine\n    cards: []\n') => {
    const write = vi.fn<(text: string) => void>();
    const preview = vi.fn(() => Promise.resolve(0));
    const err = vi.fn();
    const go = (args: string[]) => run(args, { readExisting: () => existing, write, preview, err });
    return { write, preview, err, go };
  };

  it('writes the generated file through the injected writer, then previews it', async () => {
    const { write, preview, go } = setup();
    expect(await go([viewsDir, 'plain.yaml'])).toBe(0);
    expect(write).toHaveBeenCalledOnce();
    expect(firstWrite(write)).toContain('custom:boberopia-tile');
    expect(firstWrite(write)).not.toContain('Mine');
    expect(preview).toHaveBeenCalledOnce();
  });

  it('--keep-first keeps the existing first view in front', async () => {
    const { write, go } = setup();
    await go(['--keep-first', viewsDir, 'plain.yaml']);
    const text = firstWrite(write);
    expect(text.indexOf('Mine')).toBeGreaterThanOrEqual(0);
    expect(text.indexOf('Mine')).toBeLessThan(text.indexOf('Plain'));
  });

  it('writes nothing and previews nothing when a view is refused', async () => {
    const { write, preview, err, go } = setup();
    expect(await go([viewsDir, 'escape.yaml'])).toBe(1);
    expect(write).not.toHaveBeenCalled();
    expect(preview).not.toHaveBeenCalled();
    expect(err).toHaveBeenCalled();
  });

  it('prints usage without arguments', async () => {
    const { err, go } = setup();
    expect(await go([])).toBe(1);
    expect(err.mock.calls[0][0]).toMatch(/usage/);
  });
});
