import '../src/index';

import { coverModel, type CoverRowModel } from 'bober-core/cards/covers';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaCoversCard, coverLook } from '../src/cards/covers';
import { boberopiaStyles } from '../src/shared/styles';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const X = 'cover.x';
const Y = 'cover.y';
const AUTO = 'input_boolean.auto';
const SW_AUTO = 'switch.auto';
const LOCK = 'switch.lock';

const states = (extra: Record<string, ReturnType<typeof ent>> = {}) =>
  hass({
    [X]: ent('open', { current_position: 60 }, X),
    [Y]: ent('closed', { current_position: 0 }, Y),
    [AUTO]: ent('on', {}, AUTO),
    [SW_AUTO]: ent('off', {}, SW_AUTO),
    [LOCK]: ent('off', {}, LOCK),
    ...extra,
  });
const rows = [
  { label: 'Kitchen', entity: X, auto_entity: AUTO, lock_entity: LOCK },
  { label: 'Study', entity: Y },
];
const mount = (cfg: Record<string, unknown> = {}, h = states()) =>
  mountCard<BoberopiaCoversCard>('boberopia-covers', { rows, ...cfg }, h);

const rowEls = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLElement>('.row')];
const coverBtns = (r: Element) => [
  ...r.querySelectorAll<HTMLButtonElement>('.cover-btns .brick-btn'),
];
const toggleBtns = (r: Element) => [
  ...r.querySelectorAll<HTMLButtonElement>('.toggles .brick-btn'),
];
const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const cardCreature = (c: HTMLElement) => root(c).querySelector<SVGElement>('.peek .creature')!;
const bubble = (c: HTMLElement) =>
  root(c).querySelector<HTMLElement>('.peek-bubble [role="status"]')!;

/** The whole sheet of the card, as one string. */
const sheet = (): string =>
  [BoberopiaCoversCard.styles]
    .flat(Infinity as 1)
    .map((s) => s.cssText)
    .join('\n');

/** `css` with every `@media (prefers-reduced-motion: no-preference) { … }` block cut out. */
function withoutMotionBlocks(css: string): string {
  let out = css;
  for (;;) {
    const at = out.indexOf('@media (prefers-reduced-motion: no-preference)');
    if (at < 0) return out;
    let depth = 0;
    let end = out.indexOf('{', at);
    for (let i = end; i < out.length; i++) {
      if (out[i] === '{') depth++;
      else if (out[i] === '}' && --depth === 0) {
        end = i;
        break;
      }
    }
    out = out.slice(0, at) + out.slice(end + 1);
  }
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('coverLook', () => {
  const look = (state: string, attrs: Record<string, unknown> = {}) =>
    coverLook({ ...coverModel(ent(state, attrs, X), false), locked: false, autoOn: false });

  it('open at 60', () => {
    expect(look('open', { current_position: 60 })).toEqual({
      label: 'Open',
      level: 'fine',
      shutterPct: 40,
      unroll: 0.4,
      bubble: null,
    });
  });

  it('moving', () => {
    expect(look('closing', { current_position: 30 })).toMatchObject({
      label: 'Closing…',
      level: 'watch',
    });
    expect(look('opening', { current_position: 30 })).toMatchObject({
      label: 'Opening…',
      level: 'watch',
    });
  });

  it('closed', () => {
    expect(look('closed', { current_position: 0 })).toEqual({
      label: 'Closed',
      level: 'fine',
      shutterPct: 100,
      unroll: 1,
      bubble: null,
    });
  });

  it('offline', () => {
    const missing: CoverRowModel = {
      ...coverModel(undefined, false),
      locked: false,
      autoOn: false,
    };
    for (const m of [look('unavailable'), look('unknown'), coverLook(missing)]) {
      expect(m).toMatchObject({ label: 'Offline', level: 'alert' });
      expect(m.bubble).toBe("I can't reach this shutter");
    }
  });

  // Review Focus 1: no position falls back to the status, never NaN.
  it('without a position follows the status', () => {
    expect(look('open')).toMatchObject({ shutterPct: 0, unroll: 0 });
    expect(look('closed')).toMatchObject({ shutterPct: 100, unroll: 1 });
    for (const s of ['opening', 'stopped', 'unavailable']) {
      const l = look(s);
      expect(Number.isNaN(l.shutterPct), s).toBe(false);
      expect(Number.isNaN(l.unroll), s).toBe(false);
    }
  });
});

describe('boberopia-covers', () => {
  it('connects before setConfig without throwing', () => {
    const card = document.createElement('boberopia-covers');
    expect(() => document.body.appendChild(card)).not.toThrow();
  });

  it('identity line: #004 Rollipede STONE and the Shutters subtitle', async () => {
    const c = await mount();
    const id = text(root(c).querySelector('.identity'));
    expect(id).toContain('#004');
    expect(id).toContain('Rollipede');
    expect(id).toContain('STONE');
    expect(text(root(c).querySelector('.subtitle'))).toBe('Shutters');
  });

  it('a title replaces Shutters; the source follows it', async () => {
    const c = await mount({ title: 'Upstairs', source: 'follows the sun' });
    expect(text(root(c).querySelector('.subtitle'))).toBe('Upstairs · follows the sun');
  });

  it('a blank source adds nothing', async () => {
    const c = await mount({ source: '   ' });
    expect(text(root(c).querySelector('.subtitle'))).toBe('Shutters');
  });

  it('the shutter covers the closed share of the window; the bar shows the open share', async () => {
    const c = await mount();
    const r = rowEls(c)[0];
    expect(r.querySelector<HTMLElement>('.shutter')!.style.transform).toBe('scaleY(0.4)');
    expect(r.querySelector<HTMLElement>('.energy .fill')!.style.width).toBe('60%');
    expect(text(r.querySelector('.energy-label'))).toBe('Open');
    expect(text(r.querySelector('.energy-value'))).toBe('60%');
  });

  // Review Focus 1, rendered.
  it('without a position: open is a full bar, closed an empty one, never NaN', async () => {
    const h = states({ [X]: ent('open', {}, X), [Y]: ent('closed', {}, Y) });
    const c = await mount({}, h);
    const [open, closed] = rowEls(c);
    expect(open.querySelector<HTMLElement>('.shutter')!.style.transform).toBe('scaleY(0)');
    expect(open.querySelector<HTMLElement>('.energy .fill')!.style.width).toBe('100%');
    expect(closed.querySelector<HTMLElement>('.shutter')!.style.transform).toBe('scaleY(1)');
    expect(closed.querySelector<HTMLElement>('.energy .fill')!.style.width).toBe('0%');
    expect(root(c).innerHTML).not.toContain('NaN');
  });

  it('a moving cover with no position renders no NaN and no stray %', async () => {
    const c = await mount({}, states({ [X]: ent('opening', {}, X) }));
    const r = rowEls(c)[0];
    expect(text(r.querySelector('.energy-label'))).toBe('Opening…');
    expect(r.querySelector('.energy-value')).toBeNull();
    expect(root(c).innerHTML).not.toContain('NaN');
  });

  it('Open, Stop and Close call the cover services, and no hass-action', async () => {
    const h = states();
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const events = collectActions(c);
    const b = coverBtns(rowEls(c)[0]);
    expect(b.map((x) => text(x))).toEqual(['▲ Open', '■ Stop', '▼ Close']);
    expect(b.map((x) => [...x.classList].filter((k) => k !== 'brick-btn'))).toEqual([
      ['go'],
      ['neutral'],
      ['close'],
    ]);
    for (const x of b) tap(x);
    expect(spy.mock.calls).toEqual([
      ['cover', 'open_cover', { entity_id: X }],
      ['cover', 'stop_cover', { entity_id: X }],
      ['cover', 'close_cover', { entity_id: X }],
    ]);
    expect(events).toEqual([]);
  });

  it('a closed cover disables Close only', async () => {
    const c = await mount();
    expect(coverBtns(rowEls(c)[1]).map((x) => x.disabled)).toEqual([false, false, true]);
  });

  it('locked: all three cover buttons are disabled and call nothing', async () => {
    const h = states({ [LOCK]: ent('on', {}, LOCK) });
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const b = coverBtns(rowEls(c)[0]);
    expect(b.every((x) => x.disabled)).toBe(true);
    for (const x of b) tap(x);
    expect(spy).not.toHaveBeenCalled();
  });

  it('Auto is lit when on and off when off; taps use the core toggle path', async () => {
    const h = states();
    const spy = vi.spyOn(h, 'callService');
    const c = await mount(
      {
        rows: [
          { label: 'A', entity: X, auto_entity: AUTO },
          { label: 'B', entity: X, auto_entity: SW_AUTO },
        ],
      },
      h,
    );
    const [a, b] = rowEls(c).map((r) => toggleBtns(r)[0]);
    expect(text(a)).toBe('Auto');
    expect(a.classList.contains('lit')).toBe(true);
    expect(a.getAttribute('aria-pressed')).toBe('true');
    expect(b.classList.contains('off')).toBe(true);
    expect(b.getAttribute('aria-pressed')).toBe('false');
    tap(a);
    tap(b);
    expect(spy.mock.calls).toEqual([
      ['homeassistant', 'toggle', { entity_id: AUTO }],
      ['switch', 'toggle', { entity_id: SW_AUTO }],
    ]);
  });

  it('the lock toggle: butter Unlocked, beige Locked; it toggles and stays enabled', async () => {
    const h = states();
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const unlocked = toggleBtns(rowEls(c)[0])[1];
    expect(text(unlocked)).toBe('Unlocked');
    expect(unlocked.classList.contains('lit')).toBe(true);
    tap(unlocked);
    expect(spy).toHaveBeenCalledExactlyOnceWith('switch', 'toggle', { entity_id: LOCK });

    const l = await mount({}, states({ [LOCK]: ent('on', {}, LOCK) }));
    const locked = toggleBtns(rowEls(l)[0])[1];
    expect(text(locked)).toBe('Locked');
    expect(locked.classList.contains('off')).toBe(true);
    expect(locked.disabled).toBe(false);
  });

  it('a row without auto or lock entities has no toggles', async () => {
    const c = await mount();
    expect(rowEls(c)[1].querySelector('.toggles')).toBeNull();
  });

  it('no emoji in the card text', async () => {
    const c = await mount({}, states({ [LOCK]: ent('on', {}, LOCK) }));
    expect(root(c).textContent).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('the row name opens more-info, without hass-action', async () => {
    const c = await mount();
    const out: string[] = [];
    c.addEventListener('hass-more-info', (e) =>
      out.push((e as CustomEvent<{ entityId: string }>).detail.entityId),
    );
    const events = collectActions(c);
    const name = rowEls(c)[0].querySelector('.row-name')!;
    expect(text(name)).toBe('Kitchen');
    tap(name);
    expect(out).toEqual([X]);
    expect(events).toEqual([]);
  });

  it('a row without a label is named after the friendly name', async () => {
    const h = states({ [X]: ent('open', { friendly_name: 'Bay Window' }, X) });
    const c = await mount({ rows: [{ entity: X }] }, h);
    expect(text(rowEls(c)[0].querySelector('.row-name'))).toBe('Bay Window');
  });

  // Review Focus 2: offline rows.
  it('a missing cover: Offline, disabled buttons and the bubble', async () => {
    const h = hass({});
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({ rows: [{ label: 'Cover', entity: 'cover.missing' }] }, h);
    const r = rowEls(c)[0];
    expect(text(r.querySelector('.energy-label'))).toBe('Offline');
    const b = coverBtns(r);
    expect(b.every((x) => x.disabled)).toBe(true);
    for (const x of b) tap(x);
    expect(spy).not.toHaveBeenCalled();
    expect(text(bubble(c))).toBe("Cover: I can't reach this shutter");
    expect(bubble(c).hidden).toBe(false);
    expect(cardCreature(c).classList.contains('mood-offline')).toBe(true);
  });

  it('one of two rows offline: the creature is worried; the first offline row talks', async () => {
    const c = await mount({}, states({ [Y]: ent('unavailable', {}, Y) }));
    expect(cardCreature(c).classList.contains('mood-worried')).toBe(true);
    expect(text(bubble(c))).toBe("Study: I can't reach this shutter");
  });

  it('keeps one status region mounted; it is empty and hidden with nothing to say', async () => {
    const h = states();
    const c = await mount({}, h);
    const region = bubble(c);
    expect(region.hidden).toBe(true);
    expect(text(region)).toBe('');
    c.hass = states({ [X]: ent('unavailable', {}, X) });
    await c.updateComplete;
    expect(bubble(c)).toBe(region);
    expect(region.hidden).toBe(false);
    expect(text(region)).toBe("Kitchen: I can't reach this shutter");
    expect(root(c).querySelectorAll('[role="status"]')).toHaveLength(1);
  });

  it('card mood: busy while moving, happy when open, asleep when all closed', async () => {
    const mood = async (x: ReturnType<typeof ent>, y: ReturnType<typeof ent>) => {
      const c = await mount({}, states({ [X]: x, [Y]: y }));
      return [...cardCreature(c).classList].find((k) => k.startsWith('mood-'));
    };
    expect(await mood(ent('opening', {}, X), ent('open', {}, Y))).toBe('mood-busy');
    expect(await mood(ent('closed', {}, X), ent('open', { current_position: 20 }, Y))).toBe(
      'mood-happy',
    );
    expect(await mood(ent('closed', {}, X), ent('closed', {}, Y))).toBe('mood-asleep');
  });

  it("the card creature's pose is the rows' mean unroll", async () => {
    // Row X: 60% open → unroll 0.4; row Y: 20% open → 0.8; the mean is 0.6.
    const c = await mount({}, states({ [Y]: ent('open', { current_position: 20 }, Y) }));
    const seg = cardCreature(c).querySelector<SVGGElement>('.rollipede-segments')!;
    // 29 × (1 − 0.6) = 11.6 px toward the head.
    expect(seg.getAttribute('style')).toContain('translateX(-11.6px)');
  });

  it('a small Rollipede head rides on each shutter', async () => {
    const c = await mount();
    for (const r of rowEls(c)) {
      expect(r.querySelector('.rider .creature-head')).not.toBeNull();
    }
  });

  it('stub type is custom:boberopia-covers', () => {
    expect(BoberopiaCoversCard.getStubConfig(hass({})).type).toBe('custom:boberopia-covers');
  });
});

describe('covers styles', () => {
  const css = sheet();

  // Review Focus 3: touch size and the narrow layout.
  it('brick buttons keep a 40px touch height', () => {
    expect(css).toMatch(/\.brick-btn\s*\{[^}]*min-height: 40px/);
  });

  it('wraps the buttons below the window on a narrow row', () => {
    expect(css).toMatch(/\.row\s*\{[^}]*container-type: inline-size/);
    const at = css.search(/@container \(max-width: 299px\)/);
    expect(at).toBeGreaterThanOrEqual(0);
    const query = css.slice(at, css.indexOf('}\n', css.indexOf('flex-wrap', at)) + 1);
    expect(query).toContain('flex-wrap: wrap');
  });

  // Review Focus 5: motion.
  it('includes the base reduced-motion block', () => {
    expect(css).toContain(boberopiaStyles.cssText);
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*transition: none !important/);
  });

  it('the shutter and rider transitions only run when motion is welcome', () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{[^@]*\.shutter[^}]*transition: transform 600ms/,
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{[^@]*\.rider[^}]*transition: transform 600ms/,
    );
    const outside = withoutMotionBlocks(css);
    // The only transition left outside is the button squash from the shared sheet.
    const left = outside.match(/transition:[^;]*/g) ?? [];
    expect(left.filter((t) => !t.includes('none !important'))).toEqual([
      'transition: transform 80ms ease-out',
    ]);
  });

  it('animates only transform and opacity', () => {
    for (const t of css.match(/transition:[^;]*/g) ?? []) {
      if (t.includes('none !important')) continue;
      expect(t).toMatch(/^transition: (transform|opacity)\b/);
    }
  });
});
