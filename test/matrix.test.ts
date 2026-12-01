import '../src/index';

import { matrixCell } from 'bober-core/cards/matrix';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaMatrixCard, cellText, rowEntity, rowMood } from '../src/cards/matrix';
import { ent, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-matrix';

afterEach(() => {
  document.body.replaceChildren();
});

const cfg = {
  title: 'ACT',
  source: 'src',
  columns: ['TODAY', 'WEEK'],
  rows: [
    { label: 'A', entities: ['s.a', 's.b'], scale: 0.001, decimals: 2, unit: 'k', cls: 'g' },
    { label: 'B', entities: ['s.c', null] },
    { label: 'C', entities: [null, 's.gone'] },
  ],
};
const h = () =>
  hass({
    's.a': ent('1234.5', {}, 's.a'),
    's.b': ent('unavailable', {}, 's.b'),
    's.c': ent('7', {}, 's.c'),
  });
const mount = (c: Record<string, unknown> = cfg, hh = h()) =>
  mountCard<BoberopiaMatrixCard>(TAG, c, hh);
const cssText = () =>
  (BoberopiaMatrixCard.styles as { cssText?: string }[])
    .flat(Infinity as 1)
    .map((s) => s.cssText ?? '')
    .join('\n');

describe('helpers', () => {
  it('shows a cell without a number as --', () => {
    expect(cellText(null)).toBe('--');
    expect(cellText('1,23')).toBe('1,23');
    expect(cellText(matrixCell({ label: 'x', entities: [] }, 's.b', h()))).toBe('--');
  });

  it('heads a row with its first entity, offline when no cell has a number', () => {
    expect(rowEntity({ label: 'x', entities: [null, 's.b', 's.c'] })).toBe('s.b');
    expect(rowEntity({ label: 'x', entities: [null] })).toBeUndefined();
    expect(rowMood(['1', null])).toBe('happy');
    expect(rowMood([null, null])).toBe('offline');
    expect(rowMood([])).toBe('offline');
  });
});

describe('boberopia-matrix', () => {
  it('stub type is custom:boberopia-matrix', () => {
    expect(BoberopiaMatrixCard.getStubConfig().type).toBe('custom:boberopia-matrix');
  });

  it('renders title, columns, cells with a muted unit and the default class w', async () => {
    const card = await mount();
    const r = root(card);
    expect(r.querySelector('.title-text')!.textContent).toBe('ACT');
    expect(r.querySelector('.source')!.textContent).toBe('src');
    expect([...r.querySelectorAll('.head .col')].map((e) => e.textContent)).toEqual([
      'TODAY',
      'WEEK',
    ]);
    const nums = r.querySelectorAll('.num');
    expect(nums[0].textContent).toBe('1.23 k');
    expect(nums[0].classList.contains('g')).toBe(true);
    expect(nums[0].querySelector('.unit')!.textContent).toBe(' k');
    expect(nums[1].textContent).toBe('--');
    expect(nums[1].classList.contains('missing')).toBe(true);
    expect(nums[2].classList.contains('w')).toBe(true);
    expect(nums[3].textContent).toBe('--');
    expect(card.getGridOptions()).toEqual({ columns: 12, rows: 'auto' });
  });

  it('gives each row a head and each cell its column caption and a full title', async () => {
    const r = root(await mount());
    const heads = r.querySelectorAll('.rlabel .entity-head');
    expect(heads).toHaveLength(3);
    expect(heads[0].querySelector('svg')!.classList.contains('mood-happy')).toBe(true);
    expect(heads[2].querySelector('svg')!.classList.contains('mood-offline')).toBe(true);
    const cell = r.querySelector('.cell')!;
    expect(cell.querySelector('.cap')!.textContent).toBe('TODAY');
    expect(cell.getAttribute('title')).toBe('TODAY: 1.23 k');
    expect(r.querySelector('.lbl')!.getAttribute('title')).toBe('A');
  });

  it('the creature option sets every row head', async () => {
    const r = root(await mount({ ...cfg, creature: 'tockle' }));
    const ids = [...r.querySelectorAll('.entity-head')].map((e) => e.getAttribute('data-creature'));
    expect(ids).toEqual(['tockle', 'tockle', 'tockle']);
  });

  it('keeps coral numbers bold', () => {
    expect(cssText()).toMatch(/\.num\.r[^{]*\{[^}]*font-weight:\s*700/);
  });

  it('passes the column count by custom property (min 1)', async () => {
    const card = await mount();
    const m = root(card).querySelector<HTMLElement>('.matrix')!;
    expect(m.style.getPropertyValue('--boberopia-cols')).toBe('2');
    expect(cssText()).toContain(
      'minmax(0, 1.4fr) repeat(var(--boberopia-cols, 1), minmax(0, 1fr))',
    );
    const none = await mount({ columns: [], rows: [] });
    expect(
      root(none).querySelector<HTMLElement>('.matrix')!.style.getPropertyValue('--boberopia-cols'),
    ).toBe('1');
  });

  it('on a narrow card hides the column header, shows captions and wraps the bricks', () => {
    const css = cssText();
    const narrow = css.slice(css.indexOf('@container (max-width: 419px)'));
    expect(narrow).toMatch(/\.row\.head\s*\{\s*display: none;/);
    expect(narrow).toMatch(/\.cap\s*\{[^}]*display: block/);
    expect(narrow).toMatch(/\.mrow\s*\{[^}]*repeat\(auto-fill, minmax\(64px, 1fr\)\)/);
    expect(css).toMatch(/\.cap\s*\{\s*display: none;/);
  });

  it('re-renders on a cell entity change, not on an unrelated one', async () => {
    const base = h();
    const card = await mount(cfg, base);
    const spy = vi.spyOn(card as never, 'renderBody');
    card.hass = { ...base, states: { ...base.states, 'x.y': ent('1', {}, 'x.y') } };
    await card.updateComplete;
    expect(spy).not.toHaveBeenCalled();
    card.hass = { ...base, states: { ...base.states, 's.a': ent('2000', {}, 's.a') } };
    await card.updateComplete;
    expect(spy).toHaveBeenCalledTimes(1);
    expect(root(card).querySelector('.num')!.textContent).toBe('2.00 k');
  });

  it('cells are passive (no own-action elements)', async () => {
    const card = await mount();
    expect(root(card).querySelector('[data-bober-own-action]')).toBeNull();
  });

  it('survives missing entities and validates lists', async () => {
    const card = await mount(cfg, hass({}));
    expect(root(card).querySelectorAll('.num').length).toBe(6);
    expect(root(card).querySelectorAll('.entity-head svg.mood-offline').length).toBe(3);
    const c = new BoberopiaMatrixCard();
    expect(() => c.setConfig({ type: 'x', columns: 'a', rows: [] } as never)).toThrow(
      'columns must be a list',
    );
    expect(() => c.setConfig({ type: 'x', columns: [], rows: 'a' } as never)).toThrow(
      'rows must be a list',
    );
    expect(() => c.setConfig({ type: 'x', columns: [], rows: [null] } as never)).toThrow(
      'entities list',
    );
  });
});
