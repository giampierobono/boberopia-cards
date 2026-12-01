import '../src/index';

import { ageOf, byteSize } from 'bober-core/cards/wg-peers';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it } from 'vitest';

import {
  ageText,
  BoberopiaWgPeersCard,
  bytesText,
  peerMood,
  WG_EMPTY,
  WG_HEAD_SIZE,
} from '../src/cards/wg-peers';
import { collectActions, ent, hass, mountCard } from './helpers';

/** A byte count as the peer row renders it. */
const formatBytesShort = (h: HomeAssistant | undefined, b: unknown) => bytesText(byteSize(h, b));
/** A handshake age as the peer row renders it. */
const formatHandshake = (s: unknown) => ageText(ageOf(s));

afterEach(() => {
  document.body.replaceChildren();
});

const TAG = 'boberopia-wg-peers';
const E = 'sensor.example_wireguard_peers';
const states = (interfaces: unknown) => hass({ [E]: ent('ok', { interfaces }, E) });
const mount = (cfg: Record<string, unknown> = {}, h = states([])) =>
  mountCard<BoberopiaWgPeersCard>(TAG, { entity: E, ...cfg }, h);
const q = (el: HTMLElement, sel: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement>(sel)];
const flat = (el: Element | null | undefined) =>
  (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const rows = (card: HTMLElement) => q(card, '.peers .prow:not(.head)');
const moodOf = (row: Element) =>
  [...row.querySelector('.entity-head svg')!.classList].find((x) => x.startsWith('mood-'));

const PEERS = [
  {
    name: 'peer_phone',
    connected: true,
    allowed_ips: '198.51.100.2/32',
    endpoint: '203.0.113.4:51820',
    latest_handshake_age_seconds: 90,
    transfer_rx: 1536,
    transfer_tx: 0,
  },
  { name: 'laptop', connected: false, endpoint: '(none)', latest_handshake_age_seconds: null },
];

describe('formatBytesShort', () => {
  it('uses B K M G T, no decimals for bytes and one above', () => {
    expect(formatBytesShort(undefined, 0)).toBe('0B');
    expect(formatBytesShort(undefined, 1023)).toBe('1023B');
    expect(formatBytesShort(undefined, 1536)).toBe('1.5K');
    expect(formatBytesShort(undefined, 1024 ** 2)).toBe('1.0M');
    expect(formatBytesShort(undefined, 5 * 1024 ** 3)).toBe('5.0G');
    expect(formatBytesShort(undefined, 2 * 1024 ** 4)).toBe('2.0T');
    expect(formatBytesShort(undefined, 1024 ** 6)).toBe('1048576.0T');
  });
  it('rolls over when the rounded value reaches 1024', () => {
    expect(formatBytesShort(undefined, 1023.96 * 1024)).toBe('1.0M');
    expect(formatBytesShort(undefined, 1023.94 * 1024)).toBe('1023.9K');
    expect(formatBytesShort(undefined, 1023.6)).toBe('1.0K');
  });
  it('treats anything non-numeric as 0', () => {
    expect(formatBytesShort(undefined, undefined)).toBe('0B');
    expect(formatBytesShort(undefined, 'x')).toBe('0B');
    expect(formatBytesShort(undefined, null)).toBe('0B');
    expect(formatBytesShort(undefined, {})).toBe('0B');
  });
});

describe('formatBytesShort follows the number format of the profile', () => {
  const it_ = hass({}, { locale: { language: 'it' } });
  it('uses the decimal separator of the profile, without grouping', () => {
    expect(formatBytesShort(it_, 1536)).toBe('1,5K');
    expect(formatBytesShort(it_, 1024 ** 6)).toBe('1048576,0T');
    expect(formatBytesShort(it_, 1023)).toBe('1023B');
    expect(formatBytesShort(it_, 12 * 1024 ** 2 + 524288)).toBe('12,5M');
  });
  it('honours none and comma_decimal', () => {
    const none = hass({}, { locale: { language: 'it', number_format: 'none' } });
    const comma = hass({}, { locale: { language: 'it', number_format: 'comma_decimal' } });
    expect(formatBytesShort(none, 1024 ** 6)).toBe('1048576.0T');
    expect(formatBytesShort(comma, 1536)).toBe('1.5K');
  });
});

describe('formatHandshake', () => {
  it('gives Never for non-numbers and Ns/Nm/Nh/Nd otherwise', () => {
    expect(formatHandshake(undefined)).toBe('Never');
    expect(formatHandshake(null)).toBe('Never');
    expect(formatHandshake('5')).toBe('Never');
    expect(formatHandshake(Number.NaN)).toBe('Never');
    expect(formatHandshake(0)).toBe('0s');
    expect(formatHandshake(59.4)).toBe('59s');
    expect(formatHandshake(90)).toBe('2m');
    expect(formatHandshake(3599)).toBe('60m');
    expect(formatHandshake(7200)).toBe('2h');
    expect(formatHandshake(86400 * 3)).toBe('3d');
  });

  it('gives Never for infinities and clamps negative ages at 0s', () => {
    expect(formatHandshake(Infinity)).toBe('Never');
    expect(formatHandshake(-Infinity)).toBe('Never');
    expect(formatHandshake(-5)).toBe('0s');
  });
});

describe('render', () => {
  it('strips the peer_ prefix and shows Live / Idle pills', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const [phone, laptop] = rows(card);
    expect(phone.querySelector('.pname')!.textContent).toBe('phone');
    expect(phone.querySelector<HTMLElement>('.pname')!.title).toBe('phone');
    expect(phone.classList.contains('live')).toBe(true);
    expect(flat(phone.querySelector('.pill.live'))).toBe('Live');
    expect(laptop.querySelector('.pname')!.textContent).toBe('laptop');
    expect(laptop.classList.contains('idle')).toBe(true);
    expect(flat(laptop.querySelector('.pill.idle'))).toBe('Idle');
  });

  it('gives each peer a Wiffle head: happy while live, asleep while idle', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const [phone, laptop] = rows(card);
    expect(phone.querySelector('.entity-head')!.getAttribute('data-creature')).toBe('wiffle');
    expect(moodOf(phone)).toBe('mood-happy');
    expect(moodOf(laptop)).toBe('mood-asleep');
    expect(peerMood({ connected: true })).toBe('happy');
    expect(peerMood({ connected: false })).toBe('asleep');
    const head = phone.querySelector<HTMLElement>('.entity-head')!;
    expect(head.style.getPropertyValue('--boberopia-head-size')).toBe(`${WG_HEAD_SIZE}px`);
  });

  it('lets `creature` pick the heads', async () => {
    const card = await mount({ creature: 'rackoon' }, states([{ peers: PEERS }]));
    expect(rows(card)[0].querySelector('.entity-head')!.getAttribute('data-creature')).toBe(
      'rackoon',
    );
  });

  it('shows ip, endpoint (dash for none), handshake and rx/tx', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const [phone, laptop] = rows(card).map((r) => [...r.querySelectorAll('.cell')]);
    expect(phone[0].textContent).toBe('198.51.100.2/32');
    expect(phone[1].textContent).toBe('203.0.113.4:51820');
    expect(phone[2].textContent).toBe('2m');
    expect(flat(phone[3])).toBe('↓1.5K ↑0B');
    expect(phone[3].querySelector('.c')!.textContent).toBe('↓1.5K');
    expect(phone[3].querySelector('.a')!.textContent).toBe('↑0B');
    expect(laptop[0].textContent).toBe('—');
    expect(laptop[1].textContent).toBe('—');
    expect(laptop[2].textContent).toBe('Never');
    expect(laptop[2].classList.contains('d')).toBe(true);
    expect(phone[2].classList.contains('live')).toBe(true);
  });

  it('fills the sm-only line, with its full text as the title', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const [phone, laptop] = rows(card);
    const line = phone.querySelector<HTMLElement>('.sm-only')!;
    expect(flat(line)).toBe('198.51.100.2/32 · hs 2m · ↓1.5K ↑0B');
    expect(line.title).toBe('198.51.100.2/32 · hs 2m · ↓1.5K ↑0B');
    expect(flat(laptop.querySelector('.sm-only'))).toBe('— · hs Never · ↓0B ↑0B');
  });

  it('names a nameless peer ?', async () => {
    const card = await mount({}, states([{ peers: [{ connected: true }, { name: 5 }] }]));
    expect(rows(card).map((r) => r.querySelector('.pname')!.textContent)).toEqual(['?', '?']);
  });

  it('title reads the default title and K live / N known', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const title = card.shadowRoot!.querySelector('.title')!;
    expect(title.children).toHaveLength(2);
    expect(flat(title.children[0])).toBe('WireGuard peers');
    expect(flat(title.children[1])).toBe('1 live / 2 known');
    expect(title.children[1].querySelector('.g')!.textContent).toBe('1 live');
  });

  it('uses the title option verbatim, and the default for an empty one', async () => {
    const card = await mount({ title: 'VPN' });
    expect(flat(card.shadowRoot!.querySelector('.title-text'))).toBe('VPN');
    document.body.replaceChildren();
    const empty = await mount({ title: '' });
    expect(flat(empty.shadowRoot!.querySelector('.title-text'))).toBe('WireGuard peers');
  });

  it('has the column names in sentence case', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    expect(q(card, '.prow.head span').map((s) => s.textContent)).toEqual([
      '',
      'Peer',
      'Link',
      'VPN IP',
      'Endpoint',
      'Handshake',
      'RX / TX',
    ]);
  });

  it('rows are passive', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    expect(q(card, '[data-bober-own-action]')).toHaveLength(0);
    expect(q(card, 'button, [role="button"], [tabindex]')).toHaveLength(0);
    const events = collectActions(card);
    rows(card)[0].dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(events).toHaveLength(0);
  });

  it('keeps a row (and its head) keyed when peers change', async () => {
    const card = await mount({}, states([{ peers: PEERS }]));
    const first = rows(card)[0];
    card.hass = states([{ peers: [{ ...PEERS[0], connected: false }, PEERS[1]] }]);
    await card.updateComplete;
    expect(rows(card)[0]).toBe(first);
    expect(moodOf(first)).toBe('mood-asleep');
    expect(first.querySelector('.entity-head')!.getAttribute('data-pop')).toBe('a');
  });
});

describe('malformed data', () => {
  it.each([
    ['a string', 'oops'],
    ['an object', { peers: [{ name: 'a' }] }],
    ['null', null],
    ['a number', 5],
    ['peers not an array', [{ peers: 'oops' }, { peers: { a: 1 } }, { peers: null }]],
    ['null or numeric peers', [{ peers: [null, 4, 'x'] }, null, 7]],
  ])('interfaces as %s shows the empty line', async (_n, v) => {
    const card = await mount({}, states(v));
    expect(card.shadowRoot!.textContent).toContain(WG_EMPTY);
    expect(rows(card)).toHaveLength(0);
    expect(flat(card.shadowRoot!.querySelector('.title'))).toContain('0 live / 0 known');
  });

  it('a missing entity shows the empty line with an offline head', async () => {
    const card = await mount({}, hass({}));
    expect(card.shadowRoot!.textContent).toContain(WG_EMPTY);
    const svg = card.shadowRoot!.querySelector('.empty .entity-head svg')!;
    expect(svg.classList.contains('mood-offline')).toBe(true);
  });

  it('odd field types never print NaN or throw', async () => {
    const card = await mount(
      {},
      states([
        {
          peers: [
            {
              name: 'p',
              allowed_ips: 5,
              endpoint: {},
              latest_handshake_age_seconds: 'x',
              transfer_rx: 'big',
              transfer_tx: {},
            },
          ],
        },
      ]),
    );
    const row = rows(card)[0];
    expect(row.textContent).not.toContain('NaN');
    expect(row.textContent).not.toContain('[object');
    expect(flat(row.querySelector('.sm-only'))).toBe('5 · hs Never · ↓0B ↑0B');
  });
});

describe('responsive css', () => {
  const css = (BoberopiaWgPeersCard.styles as unknown as { cssText?: string }[])
    .map((s) => s.cssText ?? '')
    .join('');
  it('folds rows to head, name and pill under 600px, with the sm-only line', () => {
    expect(css).toMatch(/\.sm-only \{\s*display: none;/);
    const block = /@container \(max-width: 599px\) \{([\s\S]*?)\n {6}\}/.exec(css)?.[1] ?? '';
    expect(block).toMatch(/\.prow \{\s*grid-template-columns: 24px minmax\(0, 1fr\) auto;/);
    expect(block).toMatch(/\.prow > \.xs \{\s*display: none;/);
    expect(block).toMatch(/\.sm-only \{\s*display: block;\s*grid-column: 2 \/ -1;/);
    expect(block).toMatch(/\.prow\.head \{\s*display: none;/);
  });
  it('has no idle animation of its own and no button sheet', () => {
    expect(css).not.toContain('.brick-btn');
    expect(css).not.toMatch(/\.prow[^{]*\{[^}]*animation/);
  });
});

describe('editor', () => {
  it('stub type is custom:boberopia-wg-peers', () => {
    expect(BoberopiaWgPeersCard.getStubConfig(hass({}))).toEqual({
      type: 'custom:boberopia-wg-peers',
      entity: 'sensor.wireguard_peers',
    });
  });
});
