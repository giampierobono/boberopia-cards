import '../src/index';

import { galleryShotModel } from 'bober-core/cards/gallery';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  BoberopiaGalleryCard,
  DEFAULT_MIN,
  galleryLook,
  NO_DATA,
  shotAgeText,
} from '../src/cards/gallery';
import { collectActions, ent, hass, mountCard, tap } from './helpers';

const TAG = 'boberopia-gallery';
const A = 'image.example_a';
const B = 'image.example_b';
const IMAGES = [
  { entity: A, label: 'visit' },
  { entity: B, label: '' },
];
const NOW = Date.parse('2026-11-29T12:00:00Z');

const states = () => ({
  [A]: ent('2026-11-29T11:55:00Z', { entity_picture: '/api/image_proxy/image.a?token=1' }, A),
  [B]: ent('2026-11-29T09:00:00Z', {}, B),
});
const mount = (cfg: Record<string, unknown> = {}, h = hass(states())) =>
  mountCard<BoberopiaGalleryCard>(TAG, { images: IMAGES, ...cfg }, h);
const shots = (c: HTMLElement) => [...c.shadowRoot!.querySelectorAll<HTMLElement>('.shot')];
const flat = (el: Element | null | undefined) =>
  (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
/** A frame's caption as `label · age`. */
const cap = (shot: Element) =>
  `${flat(shot.querySelector('.label'))} · ${flat(shot.querySelector('.age'))}`;
const resident = (card: HTMLElement) => card.shadowRoot!.querySelector('.peek .creature')!;
const residentMood = (card: HTMLElement) =>
  [...resident(card).classList].find((x) => x.startsWith('mood-'));
const bubble = (card: HTMLElement) =>
  card.shadowRoot!.querySelector<HTMLElement>('.peek-bubble .bubble')!;
const css = (BoberopiaGalleryCard.styles as unknown as { cssText?: string }[])
  .map((s) => s.cssText ?? '')
  .join('');

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('shotAgeText', () => {
  it('reads m, h and d ago like the twin, No data when missing', () => {
    expect(shotAgeText('2026-11-29T11:55:00Z', NOW)).toBe('5m ago');
    expect(shotAgeText('2026-11-29T11:59:50Z', NOW)).toBe('0m ago');
    expect(shotAgeText('2026-11-29T09:00:00Z', NOW)).toBe('3h ago');
    expect(shotAgeText('2026-11-27T12:00:00Z', NOW)).toBe('2d ago');
    expect(shotAgeText(undefined, NOW)).toBe(NO_DATA);
    expect(shotAgeText('unknown', NOW)).toBe('No data');
  });
});

describe('galleryLook', () => {
  const shot = (entity: string, state: string | null, pic?: string) => {
    const so = state === null ? undefined : ent(state, pic ? { entity_picture: pic } : {}, entity);
    return {
      entity,
      stateObj: so,
      shot: galleryShotModel({ entity, label: entity.split('.')[1] }, so, new Set()),
    };
  };

  it('is happy while a picture shows, quiet', () => {
    expect(galleryLook([shot(A, '1', '/a.jpg'), shot(B, '1')], 'Snaps')).toEqual({
      mood: 'happy',
      bubble: null,
    });
  });

  it('is asleep when no image has a picture, quiet; unknown is not offline', () => {
    expect(galleryLook([shot(A, 'unknown'), shot(B, '1')], 'Snaps')).toEqual({
      mood: 'asleep',
      bubble: null,
    });
  });

  it('is worried and names the one offline image', () => {
    expect(galleryLook([shot(A, '1', '/a.jpg'), shot(B, 'unavailable')], 'Snaps')).toEqual({
      mood: 'worried',
      bubble: "example_b: I can't see anything",
    });
  });

  it('is offline and names the card when all are missing or unavailable', () => {
    expect(galleryLook([shot(A, null), shot(B, 'unavailable')], 'Snaps')).toEqual({
      mood: 'offline',
      bubble: "Snaps: I can't see anything",
    });
  });

  it('names the card when several images are offline among live ones', () => {
    const three = [shot(A, null), shot(B, 'unavailable'), shot('image.example_c', '1', '/c.jpg')];
    expect(galleryLook(three, 'Snaps')).toEqual({
      mood: 'worried',
      bubble: "Snaps: I can't see anything",
    });
  });
});

describe('render', () => {
  it('renders lazy images, labels, ages and No data', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(NOW);
    const c = await mount({ min: '90px' });
    const [a, b] = shots(c);
    const img = a.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('/api/image_proxy/image.a?token=1');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('alt')).toBe('');
    expect(cap(a)).toBe('visit · 5m ago');
    expect(b.querySelector('img')).toBeNull();
    expect(b.querySelector('.empty')!.textContent).toBe('No data');
    expect(cap(b)).toBe(`${B} · 3h ago`);
    const grid = c.shadowRoot!.querySelector<HTMLElement>('.gallery')!;
    expect(grid.style.getPropertyValue('--boberopia-min')).toBe('90px');
    expect(flat(c.shadowRoot!.querySelector('.title'))).toBe('Snapshots Tap to open');
  });

  it('gives a truncated label its full text as a title, and a frame an accessible name', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(NOW);
    const c = await mount();
    const [a, b] = shots(c);
    expect(a.querySelector<HTMLElement>('.label')!.title).toBe('visit');
    expect(b.querySelector<HTMLElement>('.label')!.title).toBe(B);
    expect(a.getAttribute('aria-label')).toBe('visit, 5m ago');
    expect(a.getAttribute('role')).toBe('button');
  });

  it('uses the default min and the title verbatim, falling back to Snapshots', async () => {
    const c = await mount({ title: 'LAST MOMENTS' });
    expect(flat(c.shadowRoot!.querySelector('.title-text'))).toBe('LAST MOMENTS');
    const grid = c.shadowRoot!.querySelector<HTMLElement>('.gallery')!;
    expect(grid.style.getPropertyValue('--boberopia-min')).toBe(DEFAULT_MIN);
    document.body.replaceChildren();
    const e = await mount({ title: '' });
    expect(flat(e.shadowRoot!.querySelector('.title-text'))).toBe('Snapshots');
  });

  it('hides an image that fails to load and shows it again for a new URL', async () => {
    const c = await mount();
    const first = shots(c)[0];
    expect(first.querySelector('.empty')!.getAttribute('aria-hidden')).toBe('true');
    first.querySelector('img')!.dispatchEvent(new Event('error'));
    await c.updateComplete;
    expect(shots(c)[0].querySelector('img')).toBeNull();
    expect(shots(c)[0].querySelector('.empty')!.textContent).toBe('No data');
    expect(shots(c)[0].querySelector('.empty')!.hasAttribute('aria-hidden')).toBe(false);
    // The same URL stays hidden; a new URL (a rotated token) renders again.
    c.hass = hass({
      ...states(),
      [A]: ent('2026-11-29T11:55:00Z', { entity_picture: '/new.jpg' }, A),
    });
    await c.updateComplete;
    const img = shots(c)[0].querySelector('img')!;
    expect(img.getAttribute('src')).toBe('/new.jpg');
    expect(shots(c)[0].querySelector('.empty')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('binds a hostile picture URL as an attribute, never as HTML', async () => {
    const c = await mount();
    const evil = '"><script>x</script>';
    c.hass = hass({ ...states(), [A]: ent('1', { entity_picture: evil }, A) });
    await c.updateComplete;
    expect(shots(c)[0].querySelector('img')!.getAttribute('src')).toBe(evil);
    expect(c.shadowRoot!.querySelector('script')).toBeNull();
  });

  it('tap opens more-info of that image and fires no card action', async () => {
    const c = await mount({ tap_action: { action: 'more-info' } });
    const actions = collectActions(c);
    const infos: string[] = [];
    c.addEventListener('hass-more-info', (e) =>
      infos.push((e as CustomEvent<{ entityId: string }>).detail.entityId),
    );
    const [a, b] = shots(c);
    expect(a.hasAttribute('data-bober-own-action')).toBe(true);
    tap(b, 40); // a scroll past 10 px opens nothing
    expect(infos).toEqual([]);
    tap(b);
    tap(a);
    expect(infos).toEqual([B, A]);
    expect(actions).toHaveLength(0);
  });

  it('keeps every frame a tap target of at least 40px', () => {
    const shot = /\.shot \{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(shot).toMatch(/min-height: 40px;/);
    expect(shot).toMatch(/box-sizing: border-box;/);
    expect(css).toMatch(/\.pic \{[^}]*aspect-ratio: 4 \/ 3;/);
  });

  it('wraps the grid with auto-fill like the twin, and has no button sheet', () => {
    expect(css).toMatch(
      /repeat\(\s*auto-fill,\s*minmax\(min\(100%, var\(--boberopia-min, 120px\)\), 1fr\)/,
    );
    expect(css).not.toContain('.brick-btn');
  });
});

describe('resident', () => {
  it('Hootle lives on the card, parked and quiet while pictures show', async () => {
    const c = await mount();
    expect(resident(c).getAttribute('aria-label')).toBe('Hootle');
    const identity = c.shadowRoot!.querySelector('.identity')!;
    expect(getComputedStyle(identity).marginBlockEnd).toBe('16px');
    expect(residentMood(c)).toBe('mood-happy');
    expect(c.shadowRoot!.querySelector('.peek')!.classList.contains('walking')).toBe(false);
    expect(bubble(c).hidden).toBe(true);
  });

  it('speaks when an image is offline', async () => {
    const c = await mount({}, hass({ [A]: states()[A] }));
    expect(residentMood(c)).toBe('mood-worried');
    expect(bubble(c).textContent).toBe(`${B}: I can't see anything`);
  });

  it('missing entities show No data, an offline Hootle, and never throw', async () => {
    const c = await mount({}, hass({}));
    expect(shots(c).map((s) => s.querySelector('.empty')!.textContent)).toEqual([
      'No data',
      'No data',
    ]);
    expect(cap(shots(c)[0])).toBe('visit · No data');
    expect(residentMood(c)).toBe('mood-offline');
    expect(bubble(c).textContent).toBe("Snapshots: I can't see anything");
  });

  it('lets `creature` pick the resident', async () => {
    const c = await mount({ creature: 'quillow' });
    expect(resident(c).getAttribute('aria-label')).toBe('Quillow');
  });
});

describe('editor', () => {
  it('stub type is custom:boberopia-gallery', () => {
    expect(BoberopiaGalleryCard.getStubConfig(hass({}))).toEqual({
      type: 'custom:boberopia-gallery',
      title: 'SNAPSHOTS',
      images: [{ entity: 'image.example', label: 'last' }],
    });
  });
});
