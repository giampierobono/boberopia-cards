// Fixture page for the documentation images: mounts the real creature renderer
// (renderResident) inside a card-shaped box. Built and served by tools/screenshots.mjs.
import './../src/creatures/index';

import { css, html, LitElement } from 'lit';

import { allCreatures } from '../src/creatures/registry';
import type { Mood } from '../src/creatures/types';
import { ensureFont } from '../src/shared/font';
import { renderResident, residentStyles } from '../src/shared/resident';
import { boberopiaStyles, bubbleStyles, creatureStyles } from '../src/shared/styles';

/** One card-shaped box with a creature resident, like the top of a device card. */
class FixtureResident extends LitElement {
  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    // Home Assistant defines ha-card; here it is a plain element.
    css`
      ha-card {
        display: block;
      }
    `,
  ];
  static override properties = {
    creature: { type: String },
    mood: { type: String },
    walk: { type: Boolean },
  };
  declare creature: string;
  declare mood: Mood;
  declare walk: boolean;

  override render() {
    const c = allCreatures().find((x) => x.id === this.creature);
    if (!c) return html`<ha-card>unknown creature ${this.creature}</ha-card>`;
    return html`<ha-card
      >${renderResident(c, this.mood, { walk: this.walk, bubble: null })}</ha-card
    >`;
  }
}
customElements.define('boberopia-fixture-resident', FixtureResident);

ensureFont();
Object.assign(window, {
  fixtureCreatures: () =>
    allCreatures().map((c) => ({ id: c.id, dexNo: c.dexNo, name: c.name, tag: c.tag })),
});
