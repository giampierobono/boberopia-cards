import type { StrategyCopy } from 'bober-core/strategy/view';

import { sentence } from '../shared/words';

/** Every word of the `custom:boberopia` dashboard, in the set's gentle voice. */
export const BOBEROPIA_COPY: StrategyCopy = {
  prompt: 'Welcome home',
  homeTitle: 'Home',
  otherName: 'Other',
  homeCommand: 'Everything at a glance',
  groupCommand: (id) => (id === 'other' ? 'Odds and ends' : `Inside ${sentence(id)}`),
  sections: {
    controls: 'Switches and lights',
    climate: 'Climate',
    fansVacuums: 'Fans and vacuums',
    covers: 'Shutters',
    sensors: 'Sensors',
    cameras: 'Cameras',
  },
  climateTitle: (name) => name,
  entityCount: (n) => `${n} ${n === 1 ? 'thing' : 'things'}`,
  areaSummary: (active, count) => `${active} awake · ${count}`,
  noDevices: {
    title: 'Nothing here yet',
    body: 'Add some devices or areas in Home Assistant, then reload this dashboard.',
  },
};
