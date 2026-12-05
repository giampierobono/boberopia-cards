import '../src/index';

import { cameraModel } from 'bober-core/cards/camera';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaCameraCard, cameraLook, DEFAULT_LABEL } from '../src/cards/camera';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

/** Stand-in for hui-picture-entity-card: records its config and every `hass` set. */
class FakePictureCard extends HTMLElement {
  config: Record<string, unknown> = {};
  hassSets: (HomeAssistant | undefined)[] = [];
  set hass(h: HomeAssistant | undefined) {
    this.hassSets.push(h);
  }
}
customElements.define('fake-boberopia-picture-card', FakePictureCard);

const CAM = 'camera.example';
const PTZ = {
  left: 'button.pan_left',
  right: 'button.pan_right',
  up: 'input_button.tilt_up',
  down: 'button.tilt_down',
};

let created: FakePictureCard[] = [];
const createCardElement = vi.fn((config: Record<string, unknown>) => {
  const el = new FakePictureCard();
  el.config = config;
  created.push(el);
  return el;
});

type HelperWindow = Window & { loadCardHelpers?: unknown };

beforeEach(() => {
  created = [];
  createCardElement.mockClear();
  (window as HelperWindow).loadCardHelpers = () => Promise.resolve({ createCardElement });
});

afterEach(() => {
  document.body.replaceChildren();
  delete (window as HelperWindow).loadCardHelpers;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const states = (camState: string | null, extra: Record<string, string> = {}) => {
  const s: Record<string, ReturnType<typeof ent>> = {};
  if (camState !== null) s[CAM] = ent(camState, { friendly_name: 'Front garden' }, CAM);
  for (const id of Object.values(PTZ)) s[id] = ent('unknown', {}, id);
  for (const [id, v] of Object.entries(extra)) s[id] = ent(v, {}, id);
  return s;
};

const last = <T>(l: T[]): T | undefined => l[l.length - 1];
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const text = (c: HTMLElement, sel: string) =>
  (q(c, sel)?.textContent ?? '').replace(/\s+/g, ' ').trim();
const resident = (c: HTMLElement) => q(c, '.peek .creature')!;
const bubble = (c: HTMLElement) => q(c, '.peek-bubble [role="status"] > .bubble')!;

/** Waits for the async inner card creation and the render it triggers. */
async function settle(c: BoberopiaCameraCard): Promise<void> {
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
    await c.updateComplete;
  }
}

async function mount(config: Record<string, unknown> = {}, camState: string | null = 'streaming') {
  const c = await mountCard<BoberopiaCameraCard>(
    'boberopia-camera',
    { entity: CAM, ...config },
    hass(states(camState)),
  );
  await settle(c);
  return c;
}

/** The whole sheet of the card, as one string. */
const sheet = (): string =>
  [BoberopiaCameraCard.styles]
    .flat(Infinity as 1)
    .map((s) => (s as { cssText: string }).cssText)
    .join('\n');

describe('cameraLook', () => {
  const look = (state: string | undefined) =>
    cameraLook(cameraModel(state === undefined ? undefined : ent(state, {}, CAM), CAM));

  it('is happy while the camera gives a picture, streaming or idle', () => {
    for (const s of ['streaming', 'idle', 'recording']) {
      expect(look(s), s).toEqual({
        mood: 'happy',
        status: 'Live',
        stateText: s.charAt(0).toUpperCase() + s.slice(1),
        bubble: null,
      });
    }
  });

  it('is asleep when off, with no bubble', () => {
    expect(look('off')).toEqual({ mood: 'asleep', status: 'Off', stateText: 'Off', bubble: null });
  });

  it('is offline with a bubble when unavailable or missing', () => {
    expect(look('unavailable')).toMatchObject({
      mood: 'offline',
      status: 'Offline',
      bubble: "camera.example: I can't see anything",
    });
    expect(look(undefined)).toMatchObject({ mood: 'offline', stateText: 'Unavailable' });
  });

  it('is offline without a bubble when unknown', () => {
    expect(look('unknown')).toMatchObject({ mood: 'offline', bubble: null });
  });
});

describe('boberopia-camera', () => {
  it('renders the stream element inside the brick frame', async () => {
    const c = await mount({ aspect: '4x3' });
    expect(createCardElement).toHaveBeenCalledTimes(1);
    expect(created[0].config).toEqual({
      type: 'picture-entity',
      entity: CAM,
      camera_view: 'live',
      show_name: false,
      show_state: false,
      aspect_ratio: '4x3',
      tap_action: { action: 'more-info' },
    });
    const cam = q(c, '.frame > .screen > .cam')!;
    expect(cam.contains(created[0])).toBe(true);
    expect(cam.hasAttribute('data-bober-own-action')).toBe(true);
    expect(last(created[0].hassSets)).toBe(c.hass);
  });

  it('feeds every hass to the stream and creates it only once', async () => {
    const c = await mount();
    const h = hass(states('streaming'));
    c.hass = h;
    await settle(c);
    expect(createCardElement).toHaveBeenCalledTimes(1);
    expect(last(created[0].hassSets)).toBe(h);
  });

  it('drops the stream when the camera goes off', async () => {
    const c = await mount();
    expect(q(c, '.cam')!.contains(created[0])).toBe(true);
    c.hass = hass(states('off'));
    await settle(c);
    expect(q(c, '.cam')!.contains(created[0])).toBe(false);
    expect(q(c, '.cam .placeholder')).not.toBeNull();
  });

  it('renders a placeholder without loadCardHelpers and does not throw', async () => {
    delete (window as HelperWindow).loadCardHelpers;
    const c = await mount();
    expect(q(c, '.frame .cam .placeholder')).not.toBeNull();
    expect(text(c, '.status')).toBe(`Live · ${DEFAULT_LABEL}`);
  });

  it('shows Live, the label, the name and the state when streaming', async () => {
    const c = await mount({ label: 'Garden' });
    expect(text(c, '.status')).toBe('Live · Garden');
    expect(q(c, '.hud')!.classList.contains('live')).toBe(true);
    expect(q(c, '.nosig')).toBeNull();
    expect(text(c, '.cam-name')).toBe('Front garden');
    expect(text(c, '.cam-state')).toBe('Streaming');
  });

  it('titles the clipped name and status with their full text', async () => {
    const c = await mount({ label: 'Garden' });
    expect(q(c, '.cam-name')!.title).toBe('Front garden');
    expect(q(c, '.status-text')!.title).toBe('Live · Garden');
  });

  it('shows an idle camera as live, with a happy Hootle', async () => {
    const c = await mount({}, 'idle');
    expect(text(c, '.status')).toBe(`Live · ${DEFAULT_LABEL}`);
    expect(q(c, '.nosig')).toBeNull();
    expect(resident(c).classList.contains('mood-happy')).toBe(true);
  });

  it('lets Hootle live on the card: happy while streaming', async () => {
    const c = await mount();
    expect(resident(c).getAttribute('aria-label')).toBe('Hootle');
    expect(text(c, '.identity .name')).toBe('Hootle');
    expect(text(c, '.identity .type-chip')).toBe('SPARK');
    expect(getComputedStyle(q(c, '.identity')!).marginBlockEnd).toBe('16px');
    expect(resident(c).classList.contains('mood-happy')).toBe(true);
    expect(bubble(c).hidden).toBe(true);
  });

  it('puts Hootle to sleep when the camera is off, with the night panel and no bubble', async () => {
    const c = await mount({}, 'off');
    expect(resident(c).classList.contains('mood-asleep')).toBe(true);
    expect(text(c, '.status')).toBe(`Off · ${DEFAULT_LABEL}`);
    expect(q(c, '.hud')!.classList.contains('down')).toBe(true);
    expect(text(c, '.nosig-title')).toBe('Hootle is napping');
    expect(text(c, '.nosig-state')).toBe('Off');
    expect(bubble(c).hidden).toBe(true);
  });

  it('shows Hootle offline with a bubble when unavailable', async () => {
    const c = await mount({}, 'unavailable');
    expect(resident(c).classList.contains('mood-offline')).toBe(true);
    expect(text(c, '.status')).toBe(`Offline · ${DEFAULT_LABEL}`);
    expect(text(c, '.nosig-title')).toBe('No picture');
    expect(bubble(c).hidden).toBe(false);
    expect(bubble(c).textContent).toBe("Front garden: I can't see anything");
  });

  it('treats a missing entity as unavailable and names it by its id', async () => {
    const c = await mount({}, null);
    expect(resident(c).classList.contains('mood-offline')).toBe(true);
    expect(text(c, '.cam-name')).toBe(CAM);
    expect(text(c, '.cam-state')).toBe('Unavailable');
    expect(bubble(c).textContent).toBe(`${CAM}: I can't see anything`);
    expect(createCardElement).not.toHaveBeenCalled();
  });

  it('keeps the bubble only while unavailable', async () => {
    const c = await mount({}, 'unavailable');
    c.hass = hass(states('streaming'));
    await settle(c);
    expect(bubble(c).hidden).toBe(true);
    expect(bubble(c).textContent).toBe('');
  });

  it('never lets Hootle walk: it stays perched on the frame', async () => {
    for (const s of ['streaming', 'idle', 'off', 'unavailable']) {
      const c = await mount({}, s);
      expect(q(c, '.peek')!.className, s).toBe('peek');
    }
    expect(sheet()).toMatch(/\.camera \.peek\s*\{[^}]*top:\s*-52px/);
  });

  it('shows the clock and ticks it every second', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(new Date(2026, 10, 29, 9, 5, 7));
    const c = await mount();
    expect((c as unknown as { tickMs(): number }).tickMs()).toBe(1000);
    expect(text(c, '.clock')).toBe('9:05:07 AM');
    vi.advanceTimersByTime(1000);
    await c.updateComplete;
    expect(text(c, '.clock')).toBe('9:05:08 AM');
  });

  it('shows the clock in the time format of the profile', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(new Date(2026, 10, 29, 14, 5, 7));
    const clock = async (locale: Record<string, unknown>) => {
      const h = hass(states('streaming'), { locale: { language: 'it', ...locale } });
      const c = await mountCard<BoberopiaCameraCard>('boberopia-camera', { entity: CAM }, h);
      await settle(c);
      return text(c, '.clock');
    };
    expect(await clock({})).toBe('14:05:07');
    expect(await clock({ time_format: '12' })).toBe('2:05:07 PM');
    expect(await clock({ language: 'en-US', time_format: '24' })).toBe('14:05:07');
  });

  it('keeps the pills on one line', () => {
    expect(sheet()).toMatch(/\.pill\s*\{[^}]*white-space:\s*nowrap/);
  });

  it('PTZ buttons press their entity and fire no hass-action', async () => {
    const c = await mount({ ptz: PTZ, tap_action: { action: 'more-info' } });
    const call = vi.spyOn(c.hass!, 'callService');
    const events = collectActions(c);
    const btns = root(c).querySelectorAll<HTMLButtonElement>('.ptz .brick-btn');
    expect([...btns].map((b) => b.textContent.trim())).toEqual(['◀', '▲', '▼', '▶']);
    expect([...btns].map((b) => b.getAttribute('aria-label'))).toEqual([
      'Pan left',
      'Tilt up',
      'Tilt down',
      'Pan right',
    ]);
    for (const b of btns) {
      expect(b.hasAttribute('data-bober-own-action')).toBe(true);
      tap(b, 40); // a scroll starting on the button presses nothing
      tap(b);
    }
    expect(call.mock.calls).toEqual([
      ['button', 'press', { entity_id: 'button.pan_left' }],
      ['input_button', 'press', { entity_id: 'input_button.tilt_up' }],
      ['button', 'press', { entity_id: 'button.tilt_down' }],
      ['button', 'press', { entity_id: 'button.pan_right' }],
    ]);
    expect(events.length).toBe(0);
  });

  it('renders an empty cell for a missing direction, and no pad without ptz', async () => {
    const c = await mount({ ptz: { left: PTZ.left, right: PTZ.right } });
    const cells = [...q(c, '.ptz')!.children];
    expect(cells.map((e) => e.tagName)).toEqual(['BUTTON', 'SPAN', 'SPAN', 'BUTTON']);
    const none = await mount();
    expect(q(none, '.ptz')).toBeNull();
  });

  it('disables a PTZ button whose entity is missing or unavailable', async () => {
    const c = await mount({ ptz: PTZ });
    c.hass = hass(states('streaming', { [PTZ.left]: 'unavailable' }));
    await c.updateComplete;
    const call = vi.spyOn(c.hass, 'callService');
    const btns = root(c).querySelectorAll<HTMLButtonElement>('.ptz .brick-btn');
    expect(btns[0].disabled).toBe(true);
    expect(btns[1].disabled).toBe(false);
    tap(btns[0]);
    expect(call).not.toHaveBeenCalled();
    const s = Object.fromEntries(
      Object.entries(states('streaming')).filter(([id]) => id !== PTZ.down),
    );
    c.hass = hass(s);
    await c.updateComplete;
    expect(root(c).querySelectorAll<HTMLButtonElement>('.ptz .brick-btn')[2].disabled).toBe(true);
  });

  it('stub config comes from the core', () => {
    expect(BoberopiaCameraCard.getStubConfig(hass({}))).toEqual({
      type: 'custom:boberopia-camera',
      entity: 'camera.example',
      label: 'CAM',
    });
  });

  it('uses the core editor untouched', () => {
    const form = BoberopiaCameraCard.getConfigForm();
    expect(form.schema.map((f) => (f as { name: string }).name)).toEqual([
      'entity',
      'label',
      'aspect',
    ]);
  });
});
