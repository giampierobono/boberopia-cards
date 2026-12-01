import '../src/index';

import { coverModel, type CoverRowModel } from 'bober-core/cards/covers';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaCoversCard, coverLook, coversLayout } from '../src/cards/covers';
import { residentStyles } from '../src/shared/resident';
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
const mountIn =
  (layout: string | undefined) =>
  (cfg: Record<string, unknown> = {}, h = states()) =>
    mountCard<BoberopiaCoversCard>(
      'boberopia-covers',
      { rows, ...(layout === undefined ? {} : { layout }), ...cfg },
      h,
    );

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
const bubbleBox = (c: HTMLElement) => bubble(c).querySelector<HTMLElement>(':scope > .bubble')!;

/** The whole sheet of the card, as one string. */
const sheet = (): string =>
  [BoberopiaCoversCard.styles]
    .flat(Infinity as 1)
    .map((s) => s.cssText)
    .join('\n');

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
    }
    // Missing or unavailable says so; unknown is offline and quiet, like the other residents.
    expect(look('unavailable').bubble).toBe("I can't reach this shutter");
    expect(coverLook(missing).bubble).toBe("I can't reach this shutter");
    expect(look('unknown').bubble).toBeNull();
  });

  // Review Focus 1: no position falls back to the status, never NaN.
  it.each([
    [150, 0],
    [-20, 100],
    [Infinity, 100],
  ])('clamps the shutter for position %s to %s', (pos, shutterPct) => {
    const m: CoverRowModel = {
      ...coverModel(ent('open', {}, X), false),
      locked: false,
      autoOn: false,
    };
    const l = coverLook({ ...m, pos });
    expect(l.shutterPct).toBe(shutterPct);
    expect(l.unroll).toBe(shutterPct / 100);
  });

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

// Every behaviour holds in both layouts; only the button text differs.
describe.each(['medium', 'big'] as const)('boberopia-covers (%s)', (layout) => {
  const mount = mountIn(layout);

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
    expect(b.map((x) => text(x))).toEqual(
      layout === 'big' ? ['▲ Open', '■ Stop', '▼ Close'] : ['▲', '■', '▼'],
    );
    expect(b.map((x) => x.getAttribute('aria-label'))).toEqual([
      'Open Kitchen',
      'Stop Kitchen',
      'Close Kitchen',
    ]);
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
    expect(bubbleBox(c).hidden).toBe(false);
    expect(cardCreature(c).classList.contains('mood-offline')).toBe(true);
  });

  it('one of two rows offline: the creature is worried; the first offline row talks', async () => {
    const c = await mount({}, states({ [Y]: ent('unavailable', {}, Y) }));
    expect(cardCreature(c).classList.contains('mood-worried')).toBe(true);
    expect(text(bubble(c))).toBe("Study: I can't reach this shutter");
  });

  it('every row unknown: offline and quiet; an unavailable row still names itself', async () => {
    const quiet = await mount(
      {},
      states({ [X]: ent('unknown', {}, X), [Y]: ent('unknown', {}, Y) }),
    );
    expect(cardCreature(quiet).classList.contains('mood-offline')).toBe(true);
    expect(text(bubble(quiet))).toBe('');
    expect(bubbleBox(quiet).hidden).toBe(true);
    const one = await mount(
      {},
      states({ [X]: ent('unknown', {}, X), [Y]: ent('unavailable', {}, Y) }),
    );
    expect(text(bubble(one))).toBe("Study: I can't reach this shutter");
  });

  it('keeps one status node across updates; it is never hidden, only the bubble is', async () => {
    const h = states();
    const c = await mount({}, h);
    const region = bubble(c);
    const box = bubbleBox(c);
    expect(region.hidden).toBe(false);
    expect(box.hidden).toBe(true);
    expect(text(region)).toBe('');
    c.hass = states({ [X]: ent('unavailable', {}, X) });
    await c.updateComplete;
    expect(bubble(c)).toBe(region);
    expect(bubbleBox(c)).toBe(box);
    expect(region.hidden).toBe(false);
    expect(box.hidden).toBe(false);
    expect(text(region)).toBe("Kitchen: I can't reach this shutter");
    c.hass = states();
    await c.updateComplete;
    expect(bubble(c)).toBe(region);
    expect(region.hidden).toBe(false);
    expect(box.hidden).toBe(true);
    expect(text(region)).toBe('');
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

describe('covers layouts', () => {
  const layoutOf = (c: HTMLElement) => {
    const el = root(c).querySelector('.rows')!;
    return ['medium', 'big'].filter((k) => el.classList.contains(k));
  };

  it('titles the clipped medium row name with the full name, not the big one', async () => {
    const c = await mountIn(undefined)();
    for (const r of rowEls(c)) {
      const name = r.querySelector<HTMLElement>('.row-name')!;
      expect(name.title).toBe(text(name));
      expect(name.title).not.toBe('');
    }
    const big = await mountIn('big')();
    expect(rowEls(big)[0].querySelector('.row-name')!.hasAttribute('title')).toBe(false);
  });

  it('is medium by default and for unknown values', async () => {
    expect(layoutOf(await mountIn(undefined)())).toEqual(['medium']);
    expect(layoutOf(await mountIn('huge')())).toEqual(['medium']);
    expect(layoutOf(await mountIn('big')())).toEqual(['big']);
    expect(coversLayout({})).toBe('medium');
    expect(coversLayout({ layout: 'BIG' })).toBe('medium');
    expect(coversLayout({ layout: 'big' })).toBe('big');
  });

  it('big keeps the name above the window and its column of worded buttons', async () => {
    const r = rowEls(await mountIn('big')())[0];
    expect([...r.children].map((e) => e.className)).toEqual([
      'row-name',
      'row-main',
      'energy-row',
      'toggles',
    ]);
    const main = r.querySelector('.row-main')!;
    expect([...main.children].map((e) => e.className)).toEqual(['window', 'cover-btns']);
    expect(r.querySelector('.rider svg')!.getAttribute('width')).toBe('26');
    expect(r.querySelector('.row-head')).toBeNull();
    // At 60% open the rail sits 40% down its 71px travel.
    expect(r.querySelector<HTMLElement>('.rail')!.style.transform).toBe('translateY(28.4px)');
  });

  it('medium: the window beside the name and value, the bar and one line of controls', async () => {
    const r = rowEls(await mountIn(undefined)())[0];
    expect([...r.children].map((e) => e.className)).toEqual([
      'window',
      'row-head',
      'energy-row',
      'row-ctrls',
    ]);
    expect(text(r.querySelector('.row-head .row-name'))).toBe('Kitchen');
    expect(text(r.querySelector('.row-head .row-value'))).toBe('60%');
    const ctrls = r.querySelector('.row-ctrls')!;
    expect([...ctrls.children].map((e) => e.className)).toEqual(['cover-btns', 'toggles']);
    expect(toggleBtns(r).map((x) => text(x))).toEqual(['Auto', 'Unlocked']);
    expect(r.querySelector('.rider svg')!.getAttribute('width')).toBe('20');
    // At 60% open the rail sits 40% down its 50px travel.
    expect(r.querySelector<HTMLElement>('.rail')!.style.transform).toBe('translateY(20px)');
    expect(r.querySelector('.row-main')).toBeNull();
  });

  it('medium buttons are icon-only, named by their aria-label', async () => {
    const r = rowEls(await mountIn('medium')())[1];
    for (const [b, word] of coverBtns(r).map(
      (x, i) => [x, ['Open', 'Stop', 'Close'][i]] as const,
    )) {
      expect(b.getAttribute('aria-label')).toBe(`${word} Study`);
      expect(b.querySelector('.glyph')!.getAttribute('aria-hidden')).toBe('true');
      expect(text(b)).toMatch(/^[▲■▼]$/);
    }
  });

  it('medium value: the position when open, else the status word', async () => {
    const value = async (e: ReturnType<typeof ent>) =>
      text(rowEls(await mountIn(undefined)({}, states({ [X]: e })))[0].querySelector('.row-value'));
    expect(await value(ent('open', { current_position: 60 }, X))).toBe('60%');
    expect(await value(ent('closed', { current_position: 0 }, X))).toBe('Closed');
    expect(await value(ent('opening', { current_position: 30 }, X))).toBe('Opening… 30%');
    expect(await value(ent('closing', {}, X))).toBe('Closing…');
    expect(await value(ent('unavailable', {}, X))).toBe('Offline');
  });
});

describe('Rollipede walks along the card', () => {
  const peek = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.peek')!;
  const moodStates = {
    happy: states({ [X]: ent('open', { current_position: 60 }, X), [Y]: ent('closed', {}, Y) }),
    busy: states({ [X]: ent('opening', { current_position: 30 }, X) }),
    asleep: states({ [X]: ent('closed', {}, X), [Y]: ent('closed', {}, Y) }),
    worried: states({ [Y]: ent('unavailable', {}, Y) }),
    offline: states({ [X]: ent('unavailable', {}, X), [Y]: ent('unavailable', {}, Y) }),
  };

  for (const layout of ['medium', 'big']) {
    it(`walks only when happy or busy (${layout})`, async () => {
      for (const [mood, h] of Object.entries(moodStates)) {
        const c = await mountIn(layout)({}, h);
        expect(cardCreature(c).classList.contains(`mood-${mood}`), mood).toBe(true);
        const walks = mood === 'happy' || mood === 'busy';
        expect(peek(c).classList.contains('walking'), mood).toBe(walks);
        expect(peek(c).classList.contains(`walk-${mood}`), mood).toBe(walks);
        const other = mood === 'happy' ? 'walk-busy' : 'walk-happy';
        expect(peek(c).classList.contains(other), mood).toBe(false);
      }
    });
  }

  it('switches the walk with the mood, on the same track', async () => {
    const c = await mountIn(undefined)({}, moodStates.happy);
    const track = peek(c);
    c.hass = moodStates.busy;
    await c.updateComplete;
    expect(peek(c)).toBe(track);
    expect([...track.classList].sort()).toEqual(['peek', 'walk-busy', 'walking']);
    c.hass = moodStates.worried;
    await c.updateComplete;
    expect([...track.classList]).toEqual(['peek']);
  });

  it('a track across the top, a walker box and the creature in it', async () => {
    const c = await mountIn(undefined)();
    const walker = peek(c).querySelector(':scope > .peek-walker')!;
    const facing = walker.querySelector(':scope > .peek-facing')!;
    expect(facing.querySelector(':scope > svg.creature')).toBe(cardCreature(c));
    const css = sheet();
    expect(css).toMatch(/\.peek\s*\{[^}]*position: absolute;[^}]*left: 16px;[^}]*right: 16px;/);
    expect(css).toMatch(/\.peek\s*\{[^}]*pointer-events: none/);
    // The walker is the track minus the creature; 100% of its own width is the travel,
    // and it rests at the right end.
    expect(css).toMatch(
      /\.peek-walker\s*\{[^}]*width: calc\(100% - 96px\);[^}]*transform: translateX\(100%\)/,
    );
    expect(css).toMatch(/\.peek \.creature\s*\{[^}]*pointer-events: none/);
  });
});

describe('covers styles', () => {
  const css = sheet();

  // Review Focus 3: the narrow layout. The 40px touch height is a cross-card check.
  it('wraps the buttons below the window on a narrow row', () => {
    expect(css).toMatch(/\.row\s*\{[^}]*container-type: inline-size/);
    const at = css.search(/@container \(max-width: 299px\)/);
    expect(at).toBeGreaterThanOrEqual(0);
    const query = css.slice(at, css.indexOf('}\n', css.indexOf('flex-wrap', at)) + 1);
    expect(query).toContain('flex-wrap: wrap');
  });

  it('medium: icon buttons at least 44 by 40, chips at least 32 tall', () => {
    expect(css).toMatch(
      /\.medium \.cover-btns \.brick-btn\s*\{[^}]*width: 48px;[^}]*min-width: 44px/,
    );
    expect(css).toMatch(/\.medium \.toggles \.brick-btn\s*\{[^}]*min-height: 32px/);
  });

  it('medium chips: hit area ≥40px from an invisible band around the 32px chip', () => {
    expect(css).toMatch(/\.medium \.toggles \.brick-btn\s*\{[^}]*position: relative;/);
    // 32px chip − 2 × 3px outline + 2 × 7px band = a 40px tall target.
    expect(css).toMatch(
      /\.medium \.toggles \.brick-btn::after\s*\{[^}]*content: '';[^}]*position: absolute;[^}]*inset: -7px 0;/,
    );
  });

  it('a narrow medium row puts the controls under the window and the chips on their own line', () => {
    const queries = [...css.matchAll(/@container \(max-width: 299px\)\s*\{/g)].map((m) => {
      let depth = 0;
      for (let i = m.index + m[0].length - 1; i < css.length; i++) {
        if (css[i] === '{') depth++;
        else if (css[i] === '}' && --depth === 0) return css.slice(m.index, i + 1);
      }
      return '';
    });
    // A row cannot query its own width, so the medium rows box is the container.
    expect(css).toMatch(/\.rows\.medium\s*\{[^}]*container-type: inline-size/);
    const medium = queries.find((q) => q.includes('.medium'));
    expect(medium).toBeDefined();
    expect(medium).toMatch(/\.medium \.row\s*\{[^}]*'ctrls ctrls'/);
    expect(medium).toMatch(/\.medium \.toggles\s*\{[^}]*flex: 1 1 100%;[^}]*flex-wrap: wrap/);
    expect(medium).toMatch(/\.medium \.cover-btns \.brick-btn\s*\{[^}]*flex: 1 1 0/);
  });

  // Review Focus 5: motion. The set-wide motion rules are in cards-contract.test.ts.
  it('the shutter and rider transitions only run when motion is welcome', () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{[^@]*\.shutter[^}]*transition: transform 600ms/,
    );
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: no-preference\)\s*\{[^@]*\.rider[^}]*transition: transform 600ms/,
    );
  });

  it('takes its peek, walk and bubble from the shared resident', () => {
    const sheets = [BoberopiaCoversCard.styles].flat(Infinity as 1);
    expect(sheets).toContain(residentStyles);
    // The card's own sheet adds nothing to the resident.
    const own = sheets[sheets.length - 1] as { cssText: string };
    expect(own.cssText).not.toMatch(/\.peek|@keyframes/);
  });

  it('carries the walk, blink and breathe keyframes', () => {
    for (const name of ['walk-happy', 'walk-busy', 'blink', 'breathe']) {
      expect(css).toContain(`@keyframes boberopia-${name}`);
    }
  });
});
