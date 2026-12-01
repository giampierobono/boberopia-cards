import '../src/index';

import type { BoberClockConfig } from 'bober-core/cards/clock';
import type { HassConnection, HomeAssistant } from 'bober-core/types';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaClockCard, CLOCK_HEAD_SIZE } from '../src/cards/clock';
import { collectActions, ent, haCard, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-clock';
const NIGHT = 'input_boolean.example_night';

const mount = (
  config: Partial<BoberClockConfig> & Record<string, unknown>,
  h: HomeAssistant = hass({}),
) => mountCard<BoberopiaClockCard>(TAG, config, h);
const night = (state: string) => hass({ [NIGHT]: ent(state, {}, NIGHT) });
const text = (card: HTMLElement, sel: string) => root(card).querySelector(sel)?.textContent ?? null;
const cssText = () =>
  (BoberopiaClockCard.styles as { cssText?: string }[])
    .flat(Infinity as 1)
    .map((s) => s.cssText ?? '')
    .join('\n');

type Callback = (msg: unknown) => void;

function mockConnection() {
  const subs = new Map<string, Callback>();
  const subscribe = vi.fn((cb: Callback, msg: Record<string, unknown>) => {
    subs.set(msg.template as string, cb);
    return Promise.resolve(() => Promise.resolve());
  });
  const connection = { subscribeMessage: subscribe } as unknown as HassConnection;
  return { connection, subs, subscribe };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 1, 7, 5, 0));
});

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('boberopia-clock', () => {
  it('stub type is custom:boberopia-clock', () => {
    expect(BoberopiaClockCard.getStubConfig().type).toBe('custom:boberopia-clock');
  });

  it('shows the time as HH:mm and the date as weekday, day, month (en-GB)', async () => {
    const card = await mount({});
    expect(text(card, '.time')).toBe('07:05');
    expect(text(card, '.date')).toBe('Tue 1 December');
  });

  it("puts Tockle's head beside the time, happy without an entity", async () => {
    const card = await mount({});
    const head = root(card).querySelector('.now .entity-head')!;
    expect(head.getAttribute('data-creature')).toBe('tockle');
    expect(head.querySelector('svg')!.getAttribute('width')).toBe(String(CLOCK_HEAD_SIZE));
    expect(head.querySelector('svg')!.classList.contains('mood-happy')).toBe(true);
  });

  it('follows entity: offline when it is missing; creature overrides Tockle', async () => {
    const gone = await mount({ entity: 'sensor.example_gone' });
    expect(root(gone).querySelector('.entity-head svg')!.classList.contains('mood-offline')).toBe(
      true,
    );
    const other = await mount({ creature: 'peeplet' });
    expect(root(other).querySelector('.entity-head')!.getAttribute('data-creature')).toBe(
      'peeplet',
    );
  });

  it('ticks every 10 s through the shared clock and only the time text changes', async () => {
    const card = await mount({});
    const svg = root(card).querySelector('.entity-head svg');
    const timeEl = root(card).querySelector('.time');
    vi.setSystemTime(new Date(2026, 11, 1, 7, 6, 0));
    await vi.advanceTimersByTimeAsync(10_000);
    await card.updateComplete;
    expect(text(card, '.time')).toBe('07:06');
    expect(root(card).querySelector('.entity-head svg')).toBe(svg);
    expect(root(card).querySelector('.time')).toBe(timeEl);
    expect(root(card).querySelector('.entity-head')!.hasAttribute('data-pop')).toBe(false);
  });

  it('applies time_format and date_format', async () => {
    const card = await mount({ time_format: 'h:mm A', date_format: 'dddd D MMM YYYY' });
    expect(text(card, '.time')).toBe('7:05 AM');
    expect(text(card, '.date')).toBe('Tuesday 1 Dec 2026');
  });

  it('renders a body template through renderMarkup, safely', async () => {
    const { connection, subs } = mockConnection();
    const tpl = '{{ states("sensor.example_temperature") }}';
    const card = await mount({ body: tpl }, hass({}, { connection }));
    await vi.advanceTimersByTimeAsync(0);
    subs.get(tpl)!({ result: '<span class="g">21°</span><img src=x onerror="alert(1)">' });
    await card.updateComplete;
    expect(root(card).querySelector('.body span.g')!.textContent).toBe('21°');
    expect(root(card).querySelector('.body img')).toBeNull();
  });

  it('renders a plain body as markup in Boberopia hues', async () => {
    const card = await mount({ body: '<div><span class="d">In </span>20°</div>' });
    expect(root(card).querySelector('.body span.d')!.textContent).toBe('In ');
    expect(cssText()).toMatch(/\.d\s*\{[^}]*--boberopia-muted/);
  });

  it('keeps the host and ha-card out of containment, and fills the cell', async () => {
    const css = cssText();
    const own = css.slice(css.lastIndexOf(':host {'));
    expect(own).toMatch(/:host\s*\{[^}]*content-visibility:\s*visible/);
    expect(own).toMatch(/:host\s*\{[^}]*contain:\s*none/);
    expect(css).not.toMatch(/(:host|ha-card)\s*\{[^}]*container-type/);
    expect(css).toMatch(/\.wrap\s*\{[^}]*container-type:\s*inline-size/);
    const card = await mount({});
    expect(card.hasAttribute('data-bober-fill')).toBe(true);
  });
});

describe('night overlay', () => {
  it('is a fixed full-screen layer showing the time while the entity is on', async () => {
    const card = await mount({ night_entity: NIGHT }, night('on'));
    const el = root(card).querySelector<HTMLElement>('.night')!;
    expect(el.textContent.trim()).toBe('07:05');
    const css = cssText();
    expect(css).toMatch(/\.night\s*\{[^}]*position:\s*fixed/);
    expect(css).toMatch(/\.night\s*\{[^}]*inset:\s*0/);
    expect(css).toMatch(/\.night\s*\{[^}]*z-index:\s*1000/);
    expect(haCard(card).contains(el)).toBe(false);
  });

  it('is absent without night_entity or while it is off', async () => {
    expect(root(await mount({})).querySelector('.night')).toBeNull();
    expect(root(await mount({ night_entity: NIGHT }, night('off'))).querySelector('.night')).toBe(
      null,
    );
  });

  it('hides on tap for 60 s, then comes back while the entity is still on', async () => {
    const card = await mount({ night_entity: NIGHT }, night('on'));
    root(card).querySelector<HTMLElement>('.night')!.click();
    await card.updateComplete;
    expect(root(card).querySelector('.night')).toBeNull();
    await vi.advanceTimersByTimeAsync(59_000);
    await card.updateComplete;
    expect(root(card).querySelector('.night')).toBeNull();
    await vi.advanceTimersByTimeAsync(1_000);
    await card.updateComplete;
    expect(root(card).querySelector('.night')).not.toBeNull();
  });

  it('hides on Enter and Space', async () => {
    for (const key of ['Enter', ' ']) {
      const card = await mount({ night_entity: NIGHT }, night('on'));
      const el = root(card).querySelector<HTMLElement>('.night')!;
      el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      await card.updateComplete;
      expect(root(card).querySelector('.night')).toBeNull();
    }
  });

  it('goes away when the entity turns off and leaves no hide timeout', async () => {
    const card = await mount({ night_entity: NIGHT }, night('on'));
    const baseline = vi.getTimerCount();
    root(card).querySelector<HTMLElement>('.night')!.click();
    await card.updateComplete;
    expect(vi.getTimerCount()).toBe(baseline + 1);
    card.hass = night('off');
    await card.updateComplete;
    expect(vi.getTimerCount()).toBe(baseline);
    card.hass = night('on');
    await card.updateComplete;
    expect(root(card).querySelector('.night')).not.toBeNull();
  });

  it('carries data-bober-own-action, so the card action does not fire', async () => {
    const card = await mount(
      { night_entity: NIGHT, tap_action: { action: 'toggle' } },
      night('on'),
    );
    const actions = collectActions(card);
    const el = root(card).querySelector<HTMLElement>('.night')!;
    expect(el.hasAttribute('data-bober-own-action')).toBe(true);
    el.click();
    await card.updateComplete;
    expect(actions).toHaveLength(0);
  });

  it('disconnecting clears every timer; reconnecting restarts the tick', async () => {
    const card = await mount({ night_entity: NIGHT }, night('on'));
    root(card).querySelector<HTMLElement>('.night')!.click();
    await card.updateComplete;
    card.remove();
    expect(vi.getTimerCount()).toBe(0);
    document.body.appendChild(card);
    await card.updateComplete;
    expect(root(card).querySelector('.night')).not.toBeNull();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
  });
});
