#!/usr/bin/env node
// Screenshots and GIFs for the READMEs, taken from the throwaway demo instance and a creature fixture.
// Usage: npm run demo:up && node tools/screenshots.mjs [--only cards|strategy|roster|creatures|tour|header|theme]; npm run demo:down
// Needs CHROMIUM_PATH (default /usr/bin/chromium) and ffmpeg for the GIFs. It never taps a card.
// Output: docs/images/*.png|gif here, docs/images/creatures/<id>.gif, and ../boberopia-theme/docs/images/*.png.
// The creature images mount the real renderer (tools/creature-fixture.ts) and step its CSS animations
// deterministically, so every frame is a settled one.
/* global document, window, getComputedStyle, customElements, requestAnimationFrame -- browser globals used only inside page.evaluate callbacks */
import { spawnSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import { createConnection, createLongLivedTokenAuth } from 'home-assistant-js-websocket';
import { chromium } from 'playwright-core';
import { build } from 'vite';

const BASE = 'http://127.0.0.1:8125';
const DEMO_DIR = join(tmpdir(), 'boberopia-demo');
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IMAGES = join(ROOT, 'docs', 'images');
const CREATURE_IMAGES = join(IMAGES, 'creatures');
const THEME_IMAGES = join(ROOT, '..', 'boberopia-theme', 'docs', 'images');
const CHROMIUM = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';
const GALLERY_PATH = 'boberopia-gallery';
const STRATEGY_PATH = 'boberopia-demo';
const DESKTOP = { width: 1280, height: 800 };
/** The hero GIF's viewport: the whole living-room view, with no card cut at the bottom. */
const HERO = { width: 1280, height: 1190 };
const AREA_HEIGHT = 600;
const MOBILE = { width: 390, height: 844 };
// The strategy's five tabs all fit from this width on (no overflow chevron).
const STRATEGY_MOBILE = { width: 480, height: 1040 };
const THEME_NAME = 'Boberopia';
const THEME_BACKGROUND = '#C6E8C4';
const PAGE_BACKGROUND = THEME_BACKGROUND;

const { values } = parseArgs({ options: { only: { type: 'string' } } });
const wanted = (part) => !values.only || values.only === part;

let token = ''; // read once the demo is up

const E = { temp: 'sensor.outside_temperature', hum: 'sensor.outside_humidity' };
const containers = {
  containers_entity: 'sensor.docker_containers',
  stats_entity: 'sensor.docker_container_stats',
};

// One card per registered type, on demo entities. Wide cards get a wider section.
const CARDS = [
  [
    'header',
    2,
    {
      health_entity: 'binary_sensor.demo_healthy',
      command: './status --all',
      tagline: 'demo instance',
      meta: 'boberopia-cards',
      checks: [{ entity: 'binary_sensor.basement_floor_wet', ok: 'off', message: 'WATER LEAK' }],
    },
  ],
  [
    'tile',
    1,
    {
      entity: E.temp,
      label: 'OUTSIDE',
      icon: 'mdi:thermometer',
      warn: 25,
      bad: 35,
      sub: 'demo sensor',
    },
  ],
  [
    'action',
    1,
    {
      name: 'Open dashboard',
      icon: 'mdi:flower',
      tap_action: { action: 'navigate', navigation_path: '/' },
    },
  ],
  ['button', 1, { entity: 'light.kitchen_lights', name: 'Kitchen' }],
  ['control', 1, { entity: E.temp, name: 'Outside' }],
  [
    'kv',
    1,
    {
      title: 'STATUS',
      rows: [
        { entity: E.temp, label: 'Temperature', unit: '°C' },
        { entity: E.hum, label: 'Humidity', unit: '%' },
        { entity: 'sensor.power_consumption', label: 'Power', unit: 'W' },
        { entity: 'binary_sensor.movement_backyard', label: 'Backyard', bad: ['on'] },
        { entity: 'lock.front_door', label: 'Front door', good: ['locked'] },
      ],
    },
  ],
  [
    'matrix',
    2,
    {
      title: 'CLIMATE',
      columns: ['NOW', 'BATTERY', 'CO2'],
      rows: [
        {
          label: 'TEMP',
          entities: [E.temp, 'sensor.outside_temperature_battery', 'sensor.carbon_dioxide'],
          decimals: 1,
        },
        { label: 'HUMID', entities: [E.hum, 'sensor.carbon_dioxide_battery', null], unit: '%' },
      ],
    },
  ],
  [
    'gallery',
    2,
    {
      title: 'SNAPSHOTS',
      images: [
        { entity: 'image.demo_shot_1', label: 'front' },
        { entity: 'image.demo_shot_2', label: 'garden' },
        { entity: 'image.demo_shot_3', label: 'garage' },
      ],
    },
  ],
  ['select', 1, { entity: 'select.speed', name: 'Speed' }],
  ['number', 1, { entity: 'number.volume', name: 'Volume' }],
  ['fan', 1, { entity: 'fan.living_room_fan' }],
  [
    'setpoint',
    1,
    { entity: E.temp, title: 'TEMPERATURE', target: 18, min: 0, max: 40, tolerance: 3, unit: '°C' },
  ],
  [
    'countdown',
    1,
    {
      title: 'CYCLE',
      remaining_entity: 'sensor.demo_cycle_remaining',
      total_entity: 'sensor.demo_cycle_total',
      status_entity: 'sensor.demo_cycle_status',
      rows: [{ label: 'Power', entity: 'sensor.power_consumption', unit: 'W' }],
    },
  ],
  [
    'vacuum',
    1,
    {
      entity: 'vacuum.demo_vacuum_0_ground_floor',
      title: 'VACUUM',
      locate: true,
      battery_entity: 'sensor.carbon_dioxide_battery',
    },
  ],
  [
    'switchboard',
    1,
    {
      title: 'SWITCHBOARD',
      rows: [
        {
          label: 'LIGHTS',
          buttons: [
            { label: 'KITCHEN', entity: 'light.kitchen_lights' },
            { label: 'CEILING', entity: 'light.ceiling_lights' },
            { label: 'BED', entity: 'light.bed_light' },
          ],
        },
        {
          label: 'MISC',
          buttons: [
            { label: 'DECOR', entity: 'switch.decorative_lights' },
            { label: 'AC', entity: 'switch.ac' },
            { label: 'WET', entity: 'binary_sensor.basement_floor_wet' },
          ],
        },
      ],
    },
  ],
  [
    'covers',
    1,
    {
      title: 'COVERS',
      rows: [
        { label: 'LIVING ROOM', entity: 'cover.living_room_window' },
        { label: 'HALL', entity: 'cover.hall_window' },
      ],
    },
  ],
  [
    'gauges',
    2,
    {
      title: 'GAUGES',
      items: [
        { entity: E.temp, label: 'TEMP', max: 40, unit: '°C', warn: 25, bad: 35 },
        { entity: E.hum, label: 'HUMIDITY', max: 100, unit: '%', warn: 70, bad: 90 },
        {
          entity: 'sensor.power_consumption',
          label: 'POWER',
          max: 500,
          unit: 'W',
          warn: 300,
          bad: 450,
        },
        { entity: 'sensor.carbon_dioxide', label: 'CO2', max: 100, unit: 'ppm', warn: 70, bad: 90 },
      ],
      footer: [{ label: 'ENERGY', entity: 'sensor.total_energy_kwh', unit: 'kWh', decimals: 1 }],
    },
  ],
  [
    'uplink',
    2,
    {
      title: 'UPLINK',
      routes: [
        {
          ok_entity: 'binary_sensor.demo_healthy',
          label: 'WAN',
          from: { title: 'HOME', text: 'demo' },
          to: { title: 'INTERNET', text: 'online' },
        },
      ],
    },
  ],
  ['camera', 1, { entity: 'camera.demo_camera', label: 'CAM' }],
  [
    'panel',
    1,
    {
      title: 'STATUS',
      size: 'l',
      source: "{{ states('sensor.outside_temperature') }} °C",
      body: '<div class="t-row"><span class="t-xl g">{{ states(\'sensor.outside_temperature\') }}</span> <span class="d">temperature</span></div>',
    },
  ],
  ['clock', 2, { time_format: 'HH:mm', date_format: 'ddd D MMMM', body: 'demo instance' }],
  ['docker-table', 2, { title: 'PROC.TABLE', ...containers }],
  ['wg-peers', 2, { entity: 'sensor.wireguard_peers' }],
  ['lan-devices', 2, { entity: 'sensor.lan_devices' }],
  ['event-log', 2, { entity: 'sensor.event_log', rows: 25, quiet: ['binary_sensor.example_door'] }],
  [
    'restart-button',
    2,
    {
      name: 'Web',
      icon: 'mdi:restart',
      container_name: 'web',
      ...containers,
      // Harmless on a demo instance, and never tapped by this script.
      tap_action: {
        action: 'perform-action',
        perform_action: 'persistent_notification.create',
        data: { message: 'demo restart' },
        confirmation: { text: 'Restart web?' },
      },
    },
  ],
].map(([type, span, config]) => ({
  type,
  span,
  card: { type: `custom:boberopia-${type}`, ...config },
}));

const galleryConfig = {
  title: 'Boberopia gallery',
  views: [
    {
      title: 'Gallery',
      path: 'gallery',
      type: 'sections',
      max_columns: 2,
      sections: CARDS.map(({ span, card }) => ({
        type: 'grid',
        column_span: span,
        cards: [card],
      })),
    },
  ],
};

async function prepareInstance() {
  const conn = await createConnection({ auth: createLongLivedTokenAuth(BASE, token) });
  try {
    try {
      await conn.sendMessagePromise({
        type: 'lovelace/dashboards/create',
        url_path: GALLERY_PATH,
        title: 'Gallery',
        icon: 'mdi:view-grid',
        mode: 'storage',
        require_admin: false,
        show_in_sidebar: true,
      });
    } catch {
      // already created by an earlier run
    }
    await conn.sendMessagePromise({
      type: 'lovelace/config/save',
      url_path: GALLERY_PATH,
      config: galleryConfig,
    });
    // Make the fan and the vacuum look alive.
    const call = (domain, service, data) =>
      conn.sendMessagePromise({ type: 'call_service', domain, service, service_data: data });
    await call('fan', 'turn_on', { entity_id: 'fan.living_room_fan', percentage: 66 });
    // The strategy's living room shows this one.
    await call('fan', 'turn_on', { entity_id: 'fan.ceiling_fan', percentage: 66 });
    await call('vacuum', 'start', { entity_id: 'vacuum.demo_vacuum_0_ground_floor' });
    // The demo's northern weather reads -24.4 °C: give the overview a plausible day instead.
    const north = 'weather.demo_weather_north';
    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
    const now = await (await fetch(`${BASE}/api/states/${north}`, { headers })).json();
    await fetch(`${BASE}/api/states/${north}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        state: now.state,
        attributes: { ...now.attributes, temperature: 12.4 },
      }),
    });
  } finally {
    conn.close();
  }
}

function hasDeepCard() {
  const stack = [document];
  while (stack.length) {
    const root = stack.pop();
    if (root.querySelector('ha-card')) return true;
    for (const el of root.querySelectorAll('*')) if (el.shadowRoot) stack.push(el.shadowRoot);
  }
  return false;
}

async function newContext(
  browser,
  { mobile = false, size: forced, reducedMotion = true, video, sidebar = true } = {},
) {
  const size = forced ?? (mobile ? MOBILE : DESKTOP);
  const context = await browser.newContext({
    viewport: size,
    deviceScaleFactor: video ? 1 : 2,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
    locale: 'en-US',
    timezoneId: 'UTC',
    ...(video ? { recordVideo: { dir: video, size } } : {}),
  });
  await context.addInitScript(
    ({ hassUrl, accessToken, hideSidebar, theme }) => {
      if (hideSidebar) localStorage.setItem('dockedSidebar', '"always_hidden"');
      localStorage.setItem(
        'hassTokens',
        JSON.stringify({
          hassUrl,
          clientId: `${hassUrl}/`,
          access_token: accessToken,
          token_type: 'Bearer',
          expires_in: 1800,
          refresh_token: '',
          expires: Date.now() + 10 * 365 * 24 * 3600 * 1000,
        }),
      );
      localStorage.setItem('selectedTheme', JSON.stringify({ theme, dark: false }));
    },
    { hassUrl: BASE, accessToken: token, hideSidebar: !sidebar, theme: THEME_NAME },
  );
  return context;
}

// The body background is transparent under the theme, so read the theme variable instead.
const themeBackground = () =>
  getComputedStyle(document.documentElement).getPropertyValue('--primary-background-color').trim();

async function waitForTheme(page) {
  await page
    .waitForFunction(
      (want) =>
        getComputedStyle(document.documentElement)
          .getPropertyValue('--primary-background-color')
          .trim()
          .toUpperCase() === want,
      THEME_BACKGROUND,
      { timeout: 60_000 },
    )
    .catch(() => {});
  await assertTheme(page);
}

async function assertTheme(page) {
  const got = (await page.evaluate(themeBackground)).toUpperCase();
  if (got !== THEME_BACKGROUND) {
    throw new Error(`theme not applied: --primary-background-color is "${got}"`);
  }
}

async function open(page, path, { cards = true } = {}) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
  if (cards) await page.waitForFunction(hasDeepCard, null, { timeout: 90_000, polling: 200 });
  // The launch splash stays on top until the first panel is ready.
  await page.waitForFunction(() => !document.querySelector('#ha-launch-screen'), null, {
    timeout: 60_000,
  });
  await waitForTheme(page);
  await page.waitForTimeout(3500);
}

/** True when no card in the page shows an error (the card picker's "Configuration error" or hui-error-card). */
async function errorCards(page) {
  return page.evaluate(() => {
    let n = 0;
    const stack = [document];
    while (stack.length) {
      const root = stack.pop();
      for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot) stack.push(el.shadowRoot);
        if (/^hui-(error|warning)-card$/.test(el.localName)) n += 1;
      }
    }
    return n;
  });
}

async function registeredTypes(page) {
  return page.evaluate(() => window.customCards?.map((c) => c.type) ?? []);
}

async function cardShots(browser) {
  const context = await newContext(browser, { sidebar: false });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await open(page, `/${GALLERY_PATH}/gallery`);
  const types = (await registeredTypes(page)).filter((t) => t.startsWith('boberopia-'));
  const missing = types.filter((t) => !CARDS.some(({ card }) => card.type === `custom:${t}`));
  if (missing.length) throw new Error(`no gallery config for: ${missing.join(', ')}`);
  console.log(`registered card types: ${types.length}`);
  const broken = await errorCards(page);
  if (broken) throw new Error(`${broken} error card(s) in the gallery`);
  for (const { type, card } of CARDS) {
    const host = page.locator(`boberopia-${type}`).first();
    await host.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const text = (await host.innerText().catch(() => '')) ?? '';
    await host.screenshot({ path: join(IMAGES, `${type}.png`) });
    console.log(`${card.type}: ${text.replace(/\s+/g, ' ').slice(0, 70)}`);
  }
  if (errors.length) console.log('page errors:', errors.slice(0, 5));
  await context.close();
}

const AREAS = ['area-living_room', 'area-kitchen'];

async function strategyShots(browser) {
  const desktop = await newContext(browser);
  const page = await desktop.newPage();
  await open(page, `/${STRATEGY_PATH}`);
  if (await errorCards(page)) throw new Error('error card on the strategy home');
  await page.screenshot({ path: join(IMAGES, 'strategy-home.png') });
  const names = ['strategy-area.png', 'strategy-area-2.png'];
  for (const [i, area] of AREAS.entries()) {
    await open(page, `/${STRATEGY_PATH}/${area}`);
    if (await errorCards(page)) throw new Error(`error card on ${area}`);
    await page.screenshot({
      path: join(IMAGES, names[i]),
      clip: { x: 0, y: 0, width: DESKTOP.width, height: AREA_HEIGHT },
    });
  }
  await desktop.close();
  const mobile = await newContext(browser, { mobile: true, size: STRATEGY_MOBILE });
  const m = await mobile.newPage();
  await open(m, `/${STRATEGY_PATH}`);
  await m.screenshot({ path: join(IMAGES, 'strategy-mobile.png') });
  await open(m, `/${STRATEGY_PATH}/${AREAS[0]}`);
  await m.screenshot({ path: join(IMAGES, 'strategy-area-mobile.png') });
  await mobile.close();
}

// ---------------------------------------------------------------------------------------------
// Creature fixture: the real renderer (resident.ts), stepped deterministically.

async function buildFixture() {
  const out = mkdtempSync(join(tmpdir(), 'boberopia-fixture-'));
  await build({
    configFile: false,
    root: ROOT,
    logLevel: 'error',
    resolve: { dedupe: ['lit', 'lit-html', 'lit-element', '@lit/reactive-element'] },
    build: {
      outDir: out,
      emptyOutDir: true,
      minify: true,
      lib: {
        entry: join(ROOT, 'tools', 'creature-fixture.ts'),
        formats: ['es'],
        fileName: () => 'fixture.js',
      },
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  });
  return readFileSync(join(out, 'fixture.js'), 'utf8');
}

async function fixturePage(browser, code, body, { reducedMotion, viewport, scale = 1 }) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: scale,
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.setContent(
    `<!doctype html><html><body style="margin:0;background:${PAGE_BACKGROUND}">${body}</body></html>`,
  );
  await page.addScriptTag({ type: 'module', content: code });
  await page.waitForFunction(() => customElements.get('boberopia-fixture-resident') !== undefined);
  return { context, page, errors };
}

const CARD_W = 300;
const roster = (list, mood) =>
  `<div id="grid" style="display:flex;flex-wrap:wrap;justify-content:center;gap:0 18px;padding:12px 18px;width:${6 * (CARD_W + 18) + 36}px;box-sizing:border-box">${list
    .map(
      (c) =>
        `<boberopia-fixture-resident style="width:${CARD_W}px" data-id="${c.id}" creature="${c.id}" mood="${mood}"></boberopia-fixture-resident>`,
    )
    .join('')}</div>`;

async function creatureList(page) {
  return page.evaluate(() => window.fixtureCreatures());
}

async function settleFixture(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.querySelectorAll('boberopia-fixture-resident')].map((e) => e.updateComplete),
    );
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
}

/** The roster sheet: every creature, happy, at rest (reduced motion). */
async function rosterSheet(browser, code, list) {
  const { context, page, errors } = await fixturePage(browser, code, roster(list, 'happy'), {
    reducedMotion: true,
    viewport: { width: 1900, height: 900 },
    scale: 2,
  });
  await settleFixture(page);
  const grid = page.locator('#grid');
  await grid.screenshot({ path: join(IMAGES, 'creatures.png') });
  if (errors.length) throw new Error(`fixture errors: ${errors.join('; ')}`);
  await context.close();
}

// The animation story of one creature. Both stories share one timeline (0.5 s, 4.6 s, 0.5 s),
// so the roster GIF can play every creature's own story side by side.
const FPS = 12;
const IDLE = 0.5;
const BUSY_START = 0.2; // skips the 4% hold before the busy walk sets off
const BUSY = 4.6; // from 4% to 100% of the 5 s round trip
const IDLE_BOB = 3; // the idle bob's period: the last idle ends on a whole period, so the GIF loops
const TOTAL = IDLE + BUSY + IDLE;

/**
 * The creatures whose home card walks its resident (src/cards): Breezle on the fan, Scuttlebot
 * on the vacuum and Thermole on the setpoint while busy, Rollipede on the covers, and Fryble
 * and Dampling on an appliance panel at work (ACTIVE_STATES). Every other resident, and every
 * head, never walks, so its GIF never shows a walk.
 */
const WALKERS = new Set(['breezle', 'scuttlebot', 'thermole', 'rollipede', 'fryble', 'dampling']);

const STORIES = {
  // Happy idle, busy walking one full round trip, idle again.
  walk: [
    { mood: 'happy', walk: false, from: 0, to: IDLE, clock: (local) => local },
    { mood: 'busy', walk: true, from: IDLE, to: IDLE + BUSY, clock: (local) => BUSY_START + local },
    {
      mood: 'happy',
      walk: false,
      from: IDLE + BUSY,
      to: TOTAL,
      clock: (local) => IDLE_BOB * 2 - IDLE + local,
    },
  ],
  // Asleep, then it wakes (its reaction plays) and stays happy in place, then dozes off again.
  // The last asleep stretch runs just before the first one on the clock, so the loop is seamless.
  wake: [
    { mood: 'asleep', walk: false, from: 0, to: IDLE, clock: (local) => IDLE + local },
    { mood: 'happy', walk: false, from: IDLE, to: IDLE + BUSY, clock: (local) => local },
    { mood: 'asleep', walk: false, from: IDLE + BUSY, to: TOTAL, clock: (local) => local },
  ],
};

/** The story of a creature: it walks in its GIF only if its home card walks it. */
const storyOf = (id) => (WALKERS.has(id) ? 'walk' : 'wake');

/**
 * Steps every resident's animations, paused: infinite ones to its story `clock`, finite ones
 * (a reaction) to the time since its phase began. `poses` maps a creature id to its times.
 */
async function pose(page, poses) {
  return page.evaluate((poses) => {
    let n = 0;
    for (const el of document.querySelectorAll('boberopia-fixture-resident')) {
      const { clock, local } = poses[el.getAttribute('creature')];
      // getAnimations() skips shadow trees: ask every shadow root under this resident.
      const all = [];
      const stack = [el.shadowRoot];
      while (stack.length) {
        const root = stack.pop();
        all.push(...root.getAnimations());
        for (const x of root.querySelectorAll('*')) if (x.shadowRoot) stack.push(x.shadowRoot);
      }
      for (const a of all) {
        a.pause();
        a.currentTime = a.effect.getComputedTiming().iterations === Infinity ? clock : local;
      }
      n += all.length;
    }
    return n;
  }, poses);
}

/** Renders every resident's own story into numbered PNG frames of `target` in `dir`. */
async function storyFrames(page, target, dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const ids = await page.evaluate(() =>
    [...document.querySelectorAll('boberopia-fixture-resident')].map((e) =>
      e.getAttribute('creature'),
    ),
  );
  const frames = Math.round(TOTAL * FPS);
  const current = {};
  let animations = 0;
  for (let i = 0; i < frames; i += 1) {
    const t = i / FPS;
    const changes = {};
    const poses = {};
    for (const id of ids) {
      const phases = STORIES[storyOf(id)];
      const phase = phases.find((p) => t >= p.from && t < p.to) ?? phases[phases.length - 1];
      if (current[id] !== phase) {
        current[id] = phase;
        changes[id] = { mood: phase.mood, walk: phase.walk };
      }
      const local = t - phase.from;
      poses[id] = { clock: phase.clock(local) * 1000, local: local * 1000 };
    }
    if (Object.keys(changes).length) {
      await page.evaluate(async (changes) => {
        const els = [...document.querySelectorAll('boberopia-fixture-resident')].filter(
          (e) => changes[e.getAttribute('creature')],
        );
        for (const el of els) Object.assign(el, changes[el.getAttribute('creature')]);
        await Promise.all(els.map((e) => e.updateComplete));
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }, changes);
    }
    animations = await pose(page, poses);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
    await target.screenshot({ path: join(dir, `f${String(i).padStart(3, '0')}.png`) });
  }
  return animations;
}

function framesToGif(dir, out, { width, colors = 64 } = {}) {
  const palette = join(dir, 'palette.png');
  const input = ['-y', '-v', 'error', '-framerate', String(FPS), '-i', join(dir, 'f%03d.png')];
  const scale = `${width ? `scale=${width}:-1:flags=lanczos` : 'null'},`;
  const a = spawnSync('ffmpeg', [
    ...input,
    '-vf',
    `${scale}palettegen=max_colors=${colors}:stats_mode=full`,
    palette,
  ]);
  const b = spawnSync('ffmpeg', [
    ...input,
    '-i',
    palette,
    '-lavfi',
    `${scale.replace(/,$/, '')}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`,
    '-loop',
    '0',
    out,
  ]);
  if (a.status !== 0 || b.status !== 0) {
    throw new Error(`ffmpeg failed for ${out}: ${a.stderr}${b.stderr}`);
  }
  console.log(`${out}: ${(statSync(out).size / 1024).toFixed(0)} KB`);
}

async function creatureGifs(browser, code, list) {
  mkdirSync(CREATURE_IMAGES, { recursive: true });
  for (const c of list) {
    const { context, page, errors } = await fixturePage(
      browser,
      code,
      `<div style="padding:0 0 0 0;width:${CARD_W}px"><boberopia-fixture-resident id="one" creature="${c.id}" mood="happy"></boberopia-fixture-resident></div>`,
      { reducedMotion: false, viewport: { width: 400, height: 300 } },
    );
    await settleFixture(page);
    const dir = join(tmpdir(), `boberopia-frames-${c.id}`);
    const n = await storyFrames(page, page.locator('#one'), dir);
    if (n === 0) throw new Error(`${c.id}: no animations found to step`);
    if (errors.length) throw new Error(`fixture errors: ${errors.join('; ')}`);
    framesToGif(dir, join(CREATURE_IMAGES, `${c.id}.gif`), { colors: 48 });
    rmSync(dir, { recursive: true, force: true });
    await context.close();
  }
}

async function rosterGif(browser, code, list) {
  const { context, page, errors } = await fixturePage(browser, code, roster(list, 'happy'), {
    reducedMotion: false,
    viewport: { width: 1900, height: 900 },
  });
  await settleFixture(page);
  const dir = join(tmpdir(), 'boberopia-frames-roster');
  await storyFrames(page, page.locator('#grid'), dir);
  if (errors.length) throw new Error(`fixture errors: ${errors.join('; ')}`);
  framesToGif(dir, join(IMAGES, 'creatures.gif'), { width: 960, colors: 96 });
  rmSync(dir, { recursive: true, force: true });
  await context.close();
}

// ---------------------------------------------------------------------------------------------

function toGif(video, out, { start = 0, seconds, width = 800, fps = 15, colors = 128 }) {
  const filters = `fps=${fps},scale=${width}:-1:flags=lanczos`;
  const palette = join(tmpdir(), 'boberopia-palette.png');
  const common = ['-y', '-v', 'error', '-ss', String(start), '-t', String(seconds), '-i', video];
  const a = spawnSync('ffmpeg', [
    ...common,
    '-vf',
    `${filters},palettegen=max_colors=${colors}`,
    palette,
  ]);
  const b = spawnSync('ffmpeg', [
    ...common,
    '-i',
    palette,
    '-lavfi',
    `${filters}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=4`,
    out,
  ]);
  rmSync(palette, { force: true });
  if (a.status !== 0 || b.status !== 0) throw new Error(`ffmpeg failed for ${out}`);
  console.log(`${out}: ${(statSync(out).size / 1024).toFixed(0)} KB`);
}

/**
 * The header's own animation: the header has no motion of its own (no creature lives there,
 * no sweep), so this records the live area view, where its clock ticks and the residents walk.
 */
async function headerGif(browser) {
  const dir = join(tmpdir(), 'boberopia-video-header');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  // Tall enough that every card of the area view is whole.
  const context = await newContext(browser, {
    reducedMotion: false,
    video: dir,
    sidebar: false,
    size: HERO,
  });
  const t0 = Date.now();
  const page = await context.newPage();
  await open(page, `/${STRATEGY_PATH}/${AREAS[0]}`);
  const start = (Date.now() - t0) / 1000;
  await page.waitForTimeout(6000);
  const video = page.video();
  await context.close();
  const file = join(dir, 'header.webm');
  renameSync(await video.path(), file);
  toGif(file, join(IMAGES, 'header-anim.gif'), {
    start,
    seconds: 6,
    fps: 12,
    colors: 96,
    width: 800,
  });
}

async function tourGif(browser) {
  const dir = join(tmpdir(), 'boberopia-video-tour');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const context = await newContext(browser, { reducedMotion: false, video: dir, sidebar: false });
  const t0 = Date.now();
  const page = await context.newPage();
  await open(page, `/${GALLERY_PATH}/gallery`);
  await page.mouse.move(640, 400);
  const start = (Date.now() - t0) / 1000;
  for (let i = 0; i < 16; i += 1) {
    await page.mouse.wheel(0, 420);
    await page.waitForTimeout(800);
  }
  const seconds = (Date.now() - t0) / 1000 - start;
  const video = page.video();
  await context.close();
  const file = join(dir, 'tour.webm');
  renameSync(await video.path(), file);
  toGif(file, join(IMAGES, 'cards-tour.gif'), { start, seconds, fps: 10, colors: 64, width: 640 });
}

async function themeShots(browser) {
  const shots = [
    ['/lovelace/0', 'dashboard.png', false],
    ['/config/general', 'settings.png', false, true],
    ['/lovelace/0', 'mobile.png', true],
  ];
  for (const [path, name, mobile, hideMap] of shots) {
    const context = await newContext(browser, { mobile });
    const page = await context.newPage();
    await open(page, path);
    if (hideMap) {
      // The Home information page draws a map of the host's location: remove it before shooting.
      await page.evaluate(() => {
        const stack = [document];
        while (stack.length) {
          const root = stack.pop();
          for (const el of root.querySelectorAll('*')) {
            if (el.shadowRoot) stack.push(el.shadowRoot);
            if (/^ha-(locations-editor|map)$/.test(el.localName)) el.remove();
          }
        }
      });
      await page.waitForTimeout(800);
      const maps = await page.evaluate(() => {
        let n = 0;
        const stack = [document];
        while (stack.length) {
          const root = stack.pop();
          for (const el of root.querySelectorAll('*')) {
            if (el.shadowRoot) stack.push(el.shadowRoot);
            if (
              /^ha-(map|locations-editor)$/.test(el.localName) ||
              /(^|\s)leaflet-/.test(el.getAttribute('class') ?? '')
            )
              n += 1;
          }
        }
        return n;
      });
      if (maps > 0) throw new Error(`${maps} map element(s) remain on ${path}: not saving ${name}`);
    }
    if (path.startsWith('/lovelace')) {
      // Home Assistant's one-off "Welcome to the new overview dashboard" banner is not part of
      // the theme: remove the banner (the largest box around its text that holds nothing else).
      const removed = await page.evaluate(() => {
        const stack = [document];
        while (stack.length) {
          const root = stack.pop();
          for (const el of root.querySelectorAll('*')) {
            if (el.shadowRoot) stack.push(el.shadowRoot);
            if (el.children.length === 0 && /Welcome to the new overview/.test(el.textContent)) {
              let box = el;
              while (box.parentElement && !/Areas|Summaries/.test(box.parentElement.textContent)) {
                box = box.parentElement;
              }
              box.remove();
              return true;
            }
          }
        }
        return false;
      });
      if (removed) await page.waitForTimeout(500);
    }
    await assertTheme(page);
    await page.screenshot({ path: join(THEME_IMAGES, name) });
    await context.close();
  }
}

// Lossless recompression of the PNGs (best effort: needs python3 with Pillow).
function optimise() {
  const code = [
    'import sys, os',
    'from PIL import Image',
    'for f in sys.argv[1:]:',
    '    im = Image.open(f); im.load(); tmp = f + ".tmp"',
    '    im.save(tmp, format="PNG", optimize=True, compress_level=9)',
    '    os.replace(tmp, f) if os.path.getsize(tmp) < os.path.getsize(f) else os.remove(tmp)',
  ].join('\n');
  const files = [IMAGES, THEME_IMAGES].flatMap((dir) =>
    readdirSync(dir)
      .filter((f) => f.endsWith('.png'))
      .map((f) => join(dir, f)),
  );
  const r = spawnSync('python3', ['-I', '-c', code, ...files], { stdio: 'inherit' });
  if (r.status !== 0) console.warn('PNG optimisation skipped (python3 with Pillow needed).');
}

const needsDemo = ['cards', 'strategy', 'tour', 'header', 'theme'].some(wanted);
const needsFixture = ['roster', 'creatures'].some(wanted);
const browser = await chromium.launch({ executablePath: CHROMIUM, headless: true });
try {
  mkdirSync(IMAGES, { recursive: true });
  mkdirSync(THEME_IMAGES, { recursive: true });
  if (needsDemo) {
    token = readFileSync(join(DEMO_DIR, 'token'), 'utf8').trim();
    await prepareInstance();
  }
  if (wanted('cards')) await cardShots(browser);
  if (wanted('strategy')) await strategyShots(browser);
  if (wanted('theme')) await themeShots(browser);
  if (needsFixture) {
    const code = await buildFixture();
    const probe = await fixturePage(browser, code, '', {
      reducedMotion: true,
      viewport: { width: 200, height: 200 },
    });
    const list = await creatureList(probe.page);
    await probe.context.close();
    console.log(`creatures: ${list.length}`);
    if (list.length !== 17) throw new Error(`expected 17 creatures, got ${list.length}`);
    if (wanted('roster')) {
      await rosterSheet(browser, code, list);
      await rosterGif(browser, code, list);
    }
    if (wanted('creatures')) await creatureGifs(browser, code, list);
  }
  if (wanted('tour')) await tourGif(browser);
  if (wanted('header')) await headerGif(browser);
  optimise();
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await browser.close();
}
