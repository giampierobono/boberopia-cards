import '../src/index';

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { DOCS_URL } from '../src/shared/docs';

/** The picker entries: [type, name, description]. */
const EXPECTED: readonly (readonly [string, string, string])[] = [
  [
    'boberopia-action',
    'Boberopia Action',
    'A small command brick with a creature head; a tap runs its action',
  ],
  [
    'boberopia-button',
    'Boberopia Button',
    'A touch brick with a creature head that lights up while its entity is on',
  ],
  [
    'boberopia-camera',
    'Boberopia Camera',
    'A live camera in a brick frame, with Hootle perched on top keeping watch',
  ],
  [
    'boberopia-clock',
    'Boberopia Clock',
    'A wall clock with Tockle, the date, a templated body and a night screen',
  ],
  [
    'boberopia-control',
    'Boberopia Control',
    'A compact control brick with a creature head, the name and its state',
  ],
  [
    'boberopia-countdown',
    'Boberopia Countdown',
    'A timer whose energy bar drains, with Tockle fretting near the end',
  ],
  [
    'boberopia-covers',
    'Boberopia Covers',
    'Shutters with a window that shows their real position, and Rollipede rolling along',
  ],
  [
    'boberopia-docker-table',
    'Boberopia Docker Table',
    'Containers in rows with a Rackoon head each, faults first, then by CPU',
  ],
  [
    'boberopia-event-log',
    'Boberopia Event Log',
    'A log of state changes with day labels and a status bullet per row, with Quillow',
  ],
  [
    'boberopia-fan',
    'Boberopia Fan',
    'A fan or air purifier with a turning pinwheel, speed bricks and presets, with Breezle',
  ],
  [
    'boberopia-gallery',
    'Boberopia Gallery',
    'Snapshot images in brick frames with their age, with Hootle; tap to open',
  ],
  [
    'boberopia-gauges',
    'Boberopia Gauges',
    'Gauges as energy bars with warn and bad thresholds, and Peeplet keeping watch',
  ],
  [
    'boberopia-header',
    'Boberopia Header',
    'A section title on a brick ledge with a leaf, the verdict and the time',
  ],
  [
    'boberopia-kv',
    'Boberopia Key/Value',
    'Labels and values in rows with a creature head; tap a row to open its entity',
  ],
  [
    'boberopia-matrix',
    'Boberopia Matrix',
    'A table of numbers as small bricks, one row per metric with a creature head',
  ],
  [
    'boberopia-number',
    'Boberopia Number',
    'A stepper with − and + bricks and a creature head for number entities',
  ],
  [
    'boberopia-panel',
    'Boberopia Panel',
    'A free-form text panel with live markup, and the appliance creature living on it',
  ],
  [
    'boberopia-restart-button',
    'Boberopia Restart Button',
    'A container restart brick with Rebootle, its live state, cpu, memory and uptime',
  ],
  [
    'boberopia-select',
    'Boberopia Select',
    'A wrapping row of option bricks with a creature head; the current one is butter',
  ],
  [
    'boberopia-setpoint',
    'Boberopia Setpoint',
    'A value against its target on a scale with a tolerance band, with Thermole',
  ],
  [
    'boberopia-switchboard',
    'Boberopia Switchboard',
    'Rows of toggle bricks with a creature head each; tap toggles, hold opens the entity',
  ],
  [
    'boberopia-tile',
    'Boberopia Tile',
    'A status tile with a creature head, its value and a level bar on the edge',
  ],
  [
    'boberopia-uplink',
    'Boberopia Uplink',
    'Routes between two nodes on a wire that breaks when the link drops, with Wiffle',
  ],
  [
    'boberopia-vacuum',
    'Boberopia Vacuum',
    'A robot vacuum lapping its floor tile, a battery bar and command bricks, with Scuttlebot',
  ],
  [
    'boberopia-lan-devices',
    'Boberopia LAN Devices',
    'Devices on the network in rows with a Wiffle head each: address, name, maker, last answer',
  ],
  [
    'boberopia-wg-peers',
    'Boberopia WireGuard Peers',
    'WireGuard peers in rows with a Wiffle head each: link, endpoint, handshake, traffic',
  ],
];

describe('card picker', () => {
  it('registers the expected picker entries', () => {
    const cards = window.customCards ?? [];
    expect(cards.map((c) => c.type).sort()).toEqual(EXPECTED.map(([t]) => t).sort());
    for (const [type, name, description] of EXPECTED) {
      const card = cards.find((c) => c.type === type);
      expect(card, type).toBeDefined();
      expect(card?.name).toBe(name);
      expect(card?.description).toBe(description);
      expect(card?.preview).toBe(true);
      expect(card?.documentationURL).toBe(`${DOCS_URL}/blob/main/docs/cards/${type}.md`);
      expect(existsSync(resolve(__dirname, '..', 'docs', 'cards', `${type}.md`)), type).toBe(true);
    }
  });
});
