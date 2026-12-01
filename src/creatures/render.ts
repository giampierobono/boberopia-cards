import { html, nothing, type TemplateResult } from 'lit';

import type { Creature, Mood } from './types';

/** Moods in which a creature is still, even when the card asks for the idle bob. */
const STILL: ReadonlySet<Mood> = new Set(['asleep', 'offline']);

/**
 * A creature's full body as an `<svg class="creature mood-<mood>">`, `size` wide (96 by
 * default) in the 4:3 body box. With a `label` it is an image with that name; without
 * one it is decoration, hidden from assistive tech. `idle` adds the slow bob
 * (creatureStyles) unless the creature is asleep or offline.
 */
export function renderCreature(
  c: Creature,
  mood: Mood,
  o: { size?: number; pose?: Record<string, number>; idle?: boolean; label?: string } = {},
): TemplateResult {
  const size = o.size ?? 96;
  const bob = o.idle && !STILL.has(mood) ? ' idle' : '';
  return html`<svg
    class="creature mood-${mood}${bob}"
    viewBox="0 0 96 72"
    width=${size}
    height=${(size * 3) / 4}
    role=${o.label ? 'img' : nothing}
    aria-label=${o.label || nothing}
    aria-hidden=${o.label ? nothing : 'true'}
  >
    ${c.body(mood, o.pose)}
  </svg>`;
}

/** A creature's head, `size` square (28 by default), always decorative. */
export function renderHead(c: Creature, mood: Mood, size = 28): TemplateResult {
  return html`<svg
    class="creature-head mood-${mood}"
    viewBox="0 0 32 32"
    width=${size}
    height=${size}
    aria-hidden="true"
  >
    ${c.head(mood)}
  </svg>`;
}
