import '../src/creatures/index';

import { describe, expect, it } from 'vitest';

import { blockle } from '../src/creatures/blockle';
import { peeplet } from '../src/creatures/peeplet';
import { allCreatures, createRegistry, creatureFor } from '../src/creatures/registry';
import type { Creature, CreatureMatch } from '../src/creatures/types';

const byId = (id: string): Creature => {
  const c = allCreatures().find((x) => x.id === id);
  if (!c) throw new Error(`missing creature ${id}`);
  return c;
};

describe('batch A roster', () => {
  it.each([
    ['fryble', 1, 'Fryble', 'HEAT'],
    ['dampling', 2, 'Dampling', 'WATER'],
    ['breezle', 3, 'Breezle', 'LEAF'],
    ['hootle', 5, 'Hootle', 'SPARK'],
    ['scuttlebot', 6, 'Scuttlebot', 'STONE'],
    ['thermole', 7, 'Thermole', 'HEAT'],
    ['plugsy', 8, 'Plugsy', 'SPARK'],
    ['peeplet', 9, 'Peeplet', 'LEAF'],
  ] as const)('registers %s as #%i %s (%s)', (id, dexNo, name, tag) => {
    const c = byId(id);
    expect(c.dexNo).toBe(dexNo);
    expect(c.name).toBe(name);
    expect(c.tag).toBe(tag);
    expect(c.blurb.length).toBeGreaterThan(0);
  });

  it.each([
    [{ domain: 'camera' }, 'hootle'],
    [{ domain: 'vacuum' }, 'scuttlebot'],
    [{ domain: 'climate' }, 'thermole'],
    [{ domain: 'fan' }, 'breezle'],
    [{ domain: 'humidifier' }, 'dampling'],
    [{ domain: 'switch' }, 'plugsy'],
    [{ domain: 'sensor' }, 'peeplet'],
    [{ icon: 'mdi:pot-steam' }, 'fryble'],
    [{ icon: 'mdi:air-purifier' }, 'breezle'],
    [{ deviceClass: 'temperature' }, 'thermole'],
    [{ domain: 'cover' }, 'rollipede'],
    [{ domain: 'lock' }, 'blockle'],
  ] as [CreatureMatch, string][])('resolves %o to %s', (m, id) => {
    expect(creatureFor(m).id).toBe(id);
  });

  it('scores a card type 3, a domain or device class 2 and an icon keyword 1', () => {
    const t = byId('thermole');
    expect(t.matches({ cardType: 'boberopia-setpoint' })).toBe(3);
    expect(t.matches({ domain: 'climate' })).toBe(2);
    expect(t.matches({ deviceClass: 'temperature' })).toBe(2);
    expect(t.matches({ icon: 'mdi:thermometer' })).toBe(1);
    expect(t.matches({ domain: 'light' })).toBe(0);
  });

  it('lets a device class win over the plain sensor domain', () => {
    expect(creatureFor({ domain: 'sensor', deviceClass: 'temperature' }).id).toBe('thermole');
    expect(creatureFor({ domain: 'sensor', deviceClass: 'humidity' }).id).toBe('dampling');
  });

  it('gives the catch-all sensor domains only 0.25, so any specific creature wins', () => {
    expect(peeplet.matches({ domain: 'sensor' })).toBe(0.25);
    expect(peeplet.matches({ domain: 'binary_sensor' })).toBe(0.25);
    expect(peeplet.matches({ cardType: 'boberopia-gauges' })).toBe(3);
    const r = createRegistry();
    r.register(blockle);
    r.register(peeplet);
    const link: Creature = {
      ...blockle,
      id: 'linky',
      dexNo: 950,
      name: 'Linky',
      matches: (m) => (m.domain === 'binary_sensor' && m.deviceClass === 'connectivity' ? 2 : 0),
    };
    r.register(link);
    expect(r.creatureFor({ domain: 'binary_sensor', deviceClass: 'connectivity' })).toBe(link);
    expect(r.creatureFor({ domain: 'binary_sensor', deviceClass: 'door' })).toBe(peeplet);
  });

  it('matches icon keywords as whole parts of the icon name', () => {
    expect(byId('breezle').matches({ icon: 'mdi:ceiling-fan' })).toBe(1);
    expect(byId('breezle').matches({ icon: 'mdi:fan-off' })).toBe(1);
    expect(byId('breezle').matches({ icon: 'mdi:fanfare' })).toBe(0);
    expect(byId('fryble').matches({ icon: 'mdi:toaster-oven' })).toBe(1);
    expect(creatureFor({ icon: 'mdi:rocket' }).id).toBe('blockle');
  });
});

describe('batch B roster', () => {
  it.each([
    ['glowmoth', 10, 'Glowmoth', 'SPARK'],
    ['rackoon', 11, 'Rackoon', 'STONE'],
    ['wiffle', 12, 'Wiffle', 'WATER'],
    ['tockle', 13, 'Tockle', 'STONE'],
    ['rebootle', 14, 'Rebootle', 'LEAF'],
    ['quillow', 15, 'Quillow', 'LEAF'],
  ] as const)('registers %s as #%i %s (%s)', (id, dexNo, name, tag) => {
    const c = byId(id);
    expect(c.dexNo).toBe(dexNo);
    expect(c.name).toBe(name);
    expect(c.tag).toBe(tag);
    expect(c.blurb.length).toBeGreaterThan(0);
  });

  it('has all 17 creatures with dex numbers 0 to 16', () => {
    expect(allCreatures().map((c) => c.dexNo)).toEqual([...Array(17).keys()]);
  });

  it.each([
    [{ domain: 'light' }, 'glowmoth'],
    [{ icon: 'mdi:server' }, 'rackoon'],
    [{ icon: 'mdi:docker' }, 'rackoon'],
    [{ cardType: 'boberopia-docker-table' }, 'rackoon'],
    [{ cardType: 'boberopia-uplink' }, 'wiffle'],
    [{ cardType: 'boberopia-wg-peers' }, 'wiffle'],
    [{ cardType: 'boberopia-lan-devices' }, 'wiffle'],
    [{ deviceClass: 'connectivity' }, 'wiffle'],
    [{ domain: 'binary_sensor', deviceClass: 'connectivity' }, 'wiffle'],
    [{ cardType: 'boberopia-clock' }, 'tockle'],
    [{ cardType: 'boberopia-countdown' }, 'tockle'],
    [{ domain: 'timer' }, 'tockle'],
    [{ cardType: 'boberopia-restart-button' }, 'rebootle'],
    [{ domain: 'script' }, 'rebootle'],
    [{ domain: 'automation' }, 'rebootle'],
    [{ domain: 'button' }, 'rebootle'],
    [{ domain: 'input_button' }, 'rebootle'],
    [{ cardType: 'boberopia-event-log' }, 'quillow'],
    [{ cardType: 'boberopia-gallery' }, 'hootle'],
    [{ icon: 'mdi:lightbulb-outline' }, 'glowmoth'],
    [{ icon: 'mdi:wifi' }, 'wiffle'],
    [{ icon: 'mdi:timer-outline' }, 'tockle'],
    [{ icon: 'mdi:restart' }, 'rebootle'],
    [{ icon: 'mdi:history' }, 'quillow'],
  ] as [CreatureMatch, string][])('resolves %o to %s', (m, id) => {
    expect(creatureFor(m).id).toBe(id);
  });

  it('finds batch B creatures from generic id words', () => {
    const pick = (entityId: string) => creatureFor({ domain: entityId.split('.')[0], entityId }).id;
    expect(pick('sensor.example_lamp_power')).toBe('glowmoth');
    expect(pick('sensor.example_server_uptime')).toBe('rackoon');
    expect(pick('sensor.example_docker_count')).toBe('rackoon');
    expect(pick('sensor.example_wifi_signal')).toBe('wiffle');
    expect(pick('sensor.example_countdown')).toBe('tockle');
    expect(pick('sensor.example_reboot_count')).toBe('rebootle');
    expect(pick('sensor.example_journal')).toBe('quillow');
  });

  it('resolves icon keyword overlaps the same way every time', () => {
    // `power` is Rebootle's (a power button); Plugsy keeps the plug and socket icons,
    // which tie with Rebootle's `power` and go to the lower dex.
    expect(creatureFor({ icon: 'mdi:power' }).id).toBe('rebootle');
    expect(creatureFor({ icon: 'mdi:power-cycle' }).id).toBe('rebootle');
    expect(creatureFor({ icon: 'mdi:power-plug' }).id).toBe('plugsy');
    expect(creatureFor({ icon: 'mdi:power-socket-eu' }).id).toBe('plugsy');
    // `eye` stays Hootle's: no batch B creature claims it.
    expect(creatureFor({ icon: 'mdi:eye' }).id).toBe('hootle');
    expect(creatureFor({ icon: 'mdi:eye-off-outline' }).id).toBe('hootle');
    // Two creatures in one icon name: the lower dex wins.
    expect(creatureFor({ icon: 'mdi:server-network' }).id).toBe('rackoon');
    expect(creatureFor({ icon: 'mdi:light-switch' }).id).toBe('plugsy');
    expect(creatureFor({ icon: 'mdi:script-text-play' }).id).toBe('rebootle');
    expect(creatureFor({ icon: 'mdi:clock-alert' }).id).toBe('tockle');
    // Only the clock alarms are Tockle's; an alarm light, panel or bell is not a clock.
    expect(creatureFor({ icon: 'mdi:alarm-snooze' }).id).toBe('tockle');
    for (const icon of ['mdi:alarm-light', 'mdi:alarm-panel', 'mdi:alarm-bell']) {
      expect(creatureFor({ icon }).id, icon).not.toBe('tockle');
    }
    // A domain beats any icon.
    expect(creatureFor({ domain: 'light', icon: 'mdi:power' }).id).toBe('glowmoth');
    expect(creatureFor({ domain: 'switch', icon: 'mdi:lightbulb' }).id).toBe('plugsy');
  });
});

describe('say', () => {
  const name = 'Kitchen helper';

  it.each(['finished', 'done', 'complete', 'Finished'])('Fryble is done on %s', (state) => {
    expect(byId('fryble').say!({ state, name })).toBe('Kitchen helper: all done, come and get it');
  });

  it('Fryble is quiet otherwise', () => {
    expect(byId('fryble').say!({ state: 'cooking', name })).toBeNull();
    expect(byId('fryble').say!({ name })).toBeNull();
  });

  it('Dampling says its tank is full', () => {
    const d = byId('dampling');
    expect(d.say!({ state: 'on', attrs: { tank_full: true }, name })).toBe(
      'Kitchen helper: my tank is full',
    );
    expect(d.say!({ state: 'full', name })).toBe('Kitchen helper: my tank is full');
    for (const flag of ['true', 'on', 'ON', 'True']) {
      expect(d.say!({ state: 'on', attrs: { tank_full: flag }, name }), flag).toBe(
        'Kitchen helper: my tank is full',
      );
    }
    for (const flag of [false, 'off', 'false', null, 1]) {
      expect(d.say!({ state: 'on', attrs: { tank_full: flag }, name }), String(flag)).toBeNull();
    }
  });

  it('Breezle asks for a new filter', () => {
    const b = byId('breezle');
    const text = 'Kitchen helper: time for a new filter';
    expect(b.say!({ state: 'on', attrs: { filter_life: 9 }, name })).toBe(text);
    expect(b.say!({ state: 'on', attrs: { filter_life: '5' }, name })).toBe(text);
    expect(b.say!({ state: 'replace_filter', name })).toBe(text);
    expect(b.say!({ state: 'on', attrs: { filter_life: 10 }, name })).toBeNull();
    expect(b.say!({ state: 'on', attrs: { filter_life: 80 }, name })).toBeNull();
    expect(b.say!({ state: 'on', name })).toBeNull();
    expect(b.say!({ state: 'on', attrs: { filter_life: 'abc' }, name })).toBeNull();
    expect(b.say!({ state: 'on', attrs: { filter_life: null }, name })).toBeNull();
  });

  it('Scuttlebot asks for help when stuck', () => {
    const s = byId('scuttlebot');
    const text = "Kitchen helper: I'm stuck, can you help?";
    expect(s.say!({ state: 'error', name })).toBe(text);
    expect(s.say!({ state: 'problem', name })).toBe(text);
    for (const state of ['cleaning', 'docked', 'returning', 'idle', 'unavailable']) {
      expect(s.say!({ state, name }), state).toBeNull();
    }
    expect(s.say!({ name })).toBeNull();
  });

  it('Wiffle says it lost the connection', () => {
    const w = byId('wiffle');
    const text = 'Kitchen helper: I lost the connection';
    for (const state of ['off', 'disconnected', 'down', 'Off']) {
      expect(w.say!({ state, name }), state).toBe(text);
    }
    for (const state of ['on', 'connected', 'unavailable', 'unknown']) {
      expect(w.say!({ state, name }), state).toBeNull();
    }
    expect(w.say!({ name })).toBeNull();
  });

  it('Hootle has nothing of its own to say', () => {
    expect('say' in byId('hootle')).toBe(false);
  });
});

describe('matching by entity id words', () => {
  const pick = (entityId: string, extra: CreatureMatch = {}) =>
    creatureFor({ domain: entityId.split('.')[0], entityId, ...extra }).id;

  it('finds the appliance creature from the object id words', () => {
    expect(pick('button.example_start_cook_a')).toBe('fryble');
    expect(pick('sensor.example_dehumidifier_left_time')).toBe('dampling');
    expect(pick('sensor.example_dryer_left_time')).toBe('dampling');
    expect(pick('sensor.example_tank_level')).toBe('dampling');
    expect(pick('sensor.example_purifier_pm25')).toBe('breezle');
  });

  it('no longer reads a bare `dry` as Dampling, but an icon or class still finds it', () => {
    expect(pick('sensor.example_dry_left_time')).toBe('peeplet');
    expect(pick('sensor.example_dry_left_time', { icon: 'mdi:air-humidifier' })).toBe('dampling');
    expect(pick('sensor.example_dry_humidity', { deviceClass: 'humidity' })).toBe('dampling');
  });

  it('scores an id word 0.5, strictly below an icon keyword', () => {
    expect(byId('dampling').matches({ entityId: 'sensor.example_tank_level' })).toBe(0.5);
    expect(byId('rackoon').matches({ icon: 'mdi:server' })).toBe(1);
  });

  it("lets an icon keyword beat another creature's id word", () => {
    // Breezle (#003) has the id word `fan`; Rackoon (#011) has the icon `server`.
    expect(pick('sensor.example_fan_rpm', { icon: 'mdi:server' })).toBe('rackoon');
    expect(pick('sensor.server_fan_rpm', { icon: 'mdi:server' })).toBe('rackoon');
    expect(pick('sensor.example_fan_rpm')).toBe('breezle');
    // Fryble (#001) has the id word `cook`; Tockle (#013) has the icon `timer`.
    expect(pick('sensor.example_cook_left', { icon: 'mdi:timer-sand' })).toBe('tockle');
    expect(pick('sensor.example_cook_left')).toBe('fryble');
  });

  it('lets an id word beat the catch-all sensor and button domains', () => {
    expect(pick('sensor.example_docker_cpu')).toBe('rackoon');
    expect(pick('binary_sensor.example_wan')).toBe('wiffle');
    expect(pick('button.example_start_cook_a')).toBe('fryble');
    expect(pick('button.example_anything')).toBe('rebootle');
  });

  it('keeps a device class (2) above an id word (1)', () => {
    expect(pick('sensor.example_temperature', { deviceClass: 'temperature' })).toBe('thermole');
    expect(pick('sensor.example_air_temperature', { deviceClass: 'temperature' })).toBe('thermole');
  });

  it('leaves an id with no creature word as before', () => {
    expect(pick('sensor.random_value')).toBe('peeplet');
    expect(creatureFor({ entityId: 'light.random_value' }).id).toBe('blockle');
  });

  it('matches whole words only, never inside a word or in the domain', () => {
    expect(pick('sensor.example_drywall')).toBe('peeplet');
    expect(creatureFor({ entityId: 'fan.example_value' }).id).toBe('blockle');
    expect(creatureFor({ entityId: 'sensor.example.fryer-power' }).id).toBe('fryble');
  });
});
