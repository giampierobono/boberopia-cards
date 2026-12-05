import { html, nothing, type TemplateResult } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { type EnergyLevel, LEVEL_FILL, TYPE_TAGS, type TypeTag } from './palette';

/** The identity line: `#004`, the name and the type tag, with an optional creature story and card subtitle. */
export function renderIdentity(o: {
  dexNo: number;
  name: string;
  tag: TypeTag;
  blurb?: string;
  subtitle?: string;
}): TemplateResult {
  const colours = TYPE_TAGS[o.tag];
  return html`<div class="identity">
      <span class="dex">#${String(o.dexNo).padStart(3, '0')}</span>
      <span class="name">${o.name}</span>
      <span class="type-chip" style=${styleMap({ background: colours.bg, color: colours.text })}
        >${o.tag}</span
      >
      ${o.blurb ? html`<span class="creature-blurb">${o.blurb}</span>` : nothing}
    </div>
    ${o.subtitle ? html`<div class="subtitle">${o.subtitle}</div>` : nothing}`;
}

/**
 * An energy bar with an optional label before it and value text after it. `pct` is
 * clamped to 0–100; `null` (unknown) leaves the track empty.
 */
export function renderEnergyBar(o: {
  pct: number | null;
  level: EnergyLevel;
  label?: string;
  valueText?: string;
}): TemplateResult {
  const pct = o.pct === null || Number.isNaN(o.pct) ? null : Math.min(100, Math.max(0, o.pct));
  return html`<div class="energy-row">
    ${o.label ? html`<span class="energy-label">${o.label}</span>` : nothing}
    <div
      class="energy"
      role="progressbar"
      aria-label=${o.label || nothing}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${pct ?? nothing}
      aria-valuetext=${o.valueText || nothing}
    >
      <div
        class="fill"
        style=${styleMap({ width: `${pct ?? 0}%`, background: LEVEL_FILL[o.level] })}
      ></div>
    </div>
    ${o.valueText ? html`<span class="energy-value">${o.valueText}</span>` : nothing}
  </div>`;
}

/**
 * A creature's speech bubble inside a polite status region. Render it on every update,
 * with `null` when there is nothing to say. The region itself is always displayed (a
 * live region that is `display: none`, or inserted together with its text, often goes
 * unannounced); only the `.bubble` inside it hides, and the region is then empty. The
 * region is a real flex box (bubbleStyles): the bubble row, with the bubble at its end.
 */
export function renderBubble(text: string | null): TemplateResult {
  const bubble = html`<div class="bubble" ?hidden=${!text}>${text ?? ''}</div>`;
  return html`<div class="bubble-status" role="status">${bubble}</div>`;
}
