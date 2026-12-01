import '../src/index';

import { countdownModel } from 'bober-core/cards/countdown';
import { afterEach, describe, expect, it } from 'vitest';

import { BoberopiaCountdownCard, countdownLook, LOW_SHARE } from '../src/cards/countdown';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-countdown';
const REM = 'sensor.example_left';
const TOT = 'number.example_total';
const STA = 'sensor.example_status';
const MODE = 'select.example_mode';
const WEIGHT = 'number.example_weight';
const IDLE = ['off', 'idle', 'standby'];

const st = (status: string, rem: string | null = '30', tot: string | null = '60') => ({
  [STA]: ent(status, {}, STA),
  ...(rem === null ? {} : { [REM]: ent(rem, {}, REM) }),
  ...(tot === null ? {} : { [TOT]: ent(tot, {}, TOT) }),
  [MODE]: ent('air_fry', {}, MODE),
  [WEIGHT]: ent('450', { unit_of_measurement: 'g' }, WEIGHT),
});
const CFG = { remaining_entity: REM, total_entity: TOT, status_entity: STA };
const mount = (cfg: Record<string, unknown> = {}, h = hass(st('cooking'))) =>
  mountCard<BoberopiaCountdownCard>(TAG, { ...CFG, ...cfg }, h);
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const txt = (c: HTMLElement, sel: string) => q(c, sel)!.textContent.replace(/\s+/g, ' ').trim();
const mood = (c: HTMLElement) =>
  [...q(c, '.hero .entity-head svg')!.classList].find((x) => x.startsWith('mood-'));
const fill = (c: HTMLElement) => q(c, '.energy .fill')!;
const cssText = () =>
  (BoberopiaCountdownCard.styles as { cssText?: string }[])
    .flat(Infinity as 1)
    .map((s) => s.cssText ?? '')
    .join('\n');

afterEach(() => {
  document.body.replaceChildren();
});

describe('countdownLook', () => {
  const look = (status: string, rem: number | null, tot: number | null) =>
    countdownLook(countdownModel(status, rem, tot, IDLE));

  it('running in minutes: busy Tockle, green bar, warm status', () => {
    expect(look('running', 30, 60)).toEqual({
      mood: 'busy',
      level: 'fine',
      big: '30',
      sub: 'min left',
      statusText: 'Running',
      statusTone: 'warm',
    });
  });

  it('running over an hour shows H:MM', () => {
    expect(look('running', 125, 180)).toMatchObject({ big: '2:05', sub: 'h:mm left' });
    expect(look('running', 59.5, 120)).toMatchObject({ big: '1:00', sub: 'h:mm left' });
  });

  it('in the last 10% Tockle worries and the bar turns coral', () => {
    expect(LOW_SHARE).toBe(0.1);
    expect(look('running', 6, 60)).toMatchObject({ mood: 'worried', level: 'alert' });
    expect(look('running', 7, 60)).toMatchObject({ mood: 'busy', level: 'fine' });
    // Without a total there is no share to fret about.
    expect(look('running', 1, null)).toMatchObject({ mood: 'busy', level: 'fine' });
  });

  it('idle: Idle, the state in sentence case, Tockle asleep', () => {
    expect(look(' standby ', 30, 60)).toEqual({
      mood: 'asleep',
      level: 'off',
      big: 'Idle',
      sub: 'Standby',
      statusText: 'Standby',
      statusTone: 'fine',
    });
  });

  it('offline: Off, No signal, Offline in coral', () => {
    expect(look('unavailable', 30, 60)).toEqual({
      mood: 'offline',
      level: 'off',
      big: 'Off',
      sub: 'No signal',
      statusText: 'Offline',
      statusTone: 'alert',
    });
  });

  it('done: Done, the state in sentence case, Tockle happy', () => {
    expect(look('cooking_completed', 0, 60)).toEqual({
      mood: 'happy',
      level: 'fine',
      big: 'Done',
      sub: 'Cooking completed',
      statusText: 'Cooking completed',
      statusTone: 'fine',
    });
  });
});

describe('boberopia-countdown', () => {
  it('stub type is custom:boberopia-countdown', () => {
    expect(BoberopiaCountdownCard.getStubConfig(hass({})).type).toBe('custom:boberopia-countdown');
  });

  it('renders the title, source, Tockle, the time left, the bar and the status', async () => {
    const c = await mount({ title: 'COOK.TIMER', source: 'fryer' });
    expect(txt(c, '.title')).toBe('COOK.TIMER fryer');
    expect(q(c, '.hero .entity-head')!.getAttribute('data-creature')).toBe('tockle');
    expect(mood(c)).toBe('mood-busy');
    expect(txt(c, '.big')).toBe('30');
    expect(txt(c, '.sub')).toBe('min left');
    expect(fill(c).style.width).toBe('50%');
    expect(fill(c).style.background).toContain('--boberopia-fine');
    expect(txt(c, '.status')).toBe('Cooking');
    expect(q(c, '.status')!.classList.contains('warm')).toBe(true);
    const d = await mount();
    expect(txt(d, '.title')).toBe('Timer');
  });

  it('drains the bar and frets in the last 10%', async () => {
    const c = await mount({}, hass(st('cooking', '5', '60')));
    expect(mood(c)).toBe('mood-worried');
    expect(fill(c).style.background).toContain('--boberopia-alert');
    c.hass = hass(st('cooking', '50', '60'));
    await c.updateComplete;
    expect(mood(c)).toBe('mood-busy');
  });

  it('the creature option overrides Tockle', async () => {
    const c = await mount({ creature: 'fryble' });
    expect(q(c, '.hero .entity-head')!.getAttribute('data-creature')).toBe('fryble');
  });

  it('dead state: Off, No signal, Offline in bold coral, rows show --', async () => {
    const c = await mount(
      { rows: [{ label: 'Basket', entity: 'sensor.example_nope' }] },
      hass(st('unavailable')),
    );
    expect(txt(c, '.big')).toBe('Off');
    expect(txt(c, '.sub')).toBe('No signal');
    expect(txt(c, '.status')).toBe('Offline');
    expect(q(c, '.status')!.classList.contains('alert')).toBe(true);
    expect(cssText()).toMatch(/\.status\.alert\s*\{[^}]*font-weight:\s*700/);
    expect(mood(c)).toBe('mood-offline');
    expect(txt(c, '.kv-row .val')).toBe('--');
  });

  it('missing entities never throw and show the offline text', async () => {
    const c = await mountCard<BoberopiaCountdownCard>(TAG, {}, hass({}));
    expect(txt(c, '.big')).toBe('Off');
    expect(txt(c, '.status')).toBe('Offline');
    expect(mood(c)).toBe('mood-offline');
  });

  it('rows: labels verbatim, values in sentence case with the unit, numbers per profile', async () => {
    const h = hass(
      { ...st('cooking'), [WEIGHT]: ent('1234.5', { unit_of_measurement: 'g' }, WEIGHT) },
      { locale: { language: 'it' } },
    );
    const c = await mount(
      {
        rows: [
          { label: 'PROGRAM', entity: MODE },
          { label: 'Weight', entity: WEIGHT },
          { label: 'Ounces', entity: WEIGHT, unit: 'oz' },
          { label: 'None', entity: 'sensor.example_nope' },
        ],
      },
      h,
    );
    const rows = [...root(c).querySelectorAll('.kv-row')];
    expect(rows.map((r) => r.children[0].textContent)).toEqual([
      'PROGRAM',
      'Weight',
      'Ounces',
      'None',
    ]);
    const val = (i: number) => rows[i].children[1].textContent.replace(/\s+/g, ' ').trim();
    expect(val(0)).toBe('Air fry');
    expect(val(1)).toBe('1.234,5 g');
    expect(val(2)).toBe('1.234,5 oz');
    expect(val(3)).toBe('--');
    expect(rows[3].children[1].classList.contains('missing')).toBe(true);
    expect(rows[1].children[1].getAttribute('title')).toBe('1.234,5 g');
  });

  it('tapping a row opens more-info without the card action', async () => {
    const c = await mount({ rows: [{ label: 'Program', entity: MODE }] });
    const events: CustomEvent<{ entityId: string }>[] = [];
    c.addEventListener('hass-more-info', (e) =>
      events.push(e as CustomEvent<{ entityId: string }>),
    );
    const act = collectActions(c);
    const row = q(c, '.kv-row')!;
    expect(row.hasAttribute('data-bober-own-action')).toBe(true);
    expect(row.getAttribute('role')).toBe('button');
    tap(row);
    expect(events.map((e) => e.detail.entityId)).toEqual([MODE]);
    expect(act.length).toBe(0);
  });

  it('rows are at least 40px tall and truncate with an ellipsis', () => {
    expect(cssText()).toMatch(/\.kv-row\s*\{[^}]*min-height:\s*40px/);
    expect(cssText()).toMatch(/\.val\s*\{[^}]*text-overflow:\s*ellipsis/);
  });

  it('idle: null falls back to the default list; a custom list wins', async () => {
    const c = await mount({ idle: null }, hass(st('Standby')));
    expect(txt(c, '.big')).toBe('Idle');
    const d = await mount({ idle: ['Cooking Completed'] }, hass(st('cooking completed', '0')));
    expect(txt(d, '.big')).toBe('Idle');
    const e = await mount({ idle: [] }, hass(st('standby', '0')));
    expect(txt(e, '.big')).toBe('Done');
  });
});
