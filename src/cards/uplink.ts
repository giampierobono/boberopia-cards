import '../creatures/index';

import {
  UplinkCardLogic,
  type UplinkNodeModel,
  type UplinkRoute,
  type UplinkRouteModel,
} from 'bober-core/cards/uplink';
import { registerCard } from 'bober-core/register';
import type { HomeAssistant } from 'bober-core/types';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { creatureOption } from '../shared/small';
import { boberopiaStyles, bubbleStyles, creatureStyles } from '../shared/styles';
import { mapTerminalColor } from '../shared/terminal-map';
import { titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

/** The tag of a route that is down, in place of its label. */
export const BROKEN_TAG = 'Link broken';

/** Main text of a node as shown: its value, else `--`. */
export const nodeText = (n: UplinkNodeModel): string => n.value ?? '--';

/** Sub line of a node as shown: its sub values joined by ` · `. */
export const nodeSub = (n: UplinkNodeModel): string => n.subParts.join(' · ');

/** The verdict at the right of the title: `All links up`, or how many are down. */
export const verdictText = (down: number): string =>
  down ? `${down} ${down === 1 ? 'link' : 'links'} down` : 'All links up';

/**
 * A route's colours: its node class (`g` by default) and its wire colour, a config colour
 * mapped from the terminal palette (leaf green by default).
 */
export function routeColours(r: UplinkRouteModel['route']): { cls: string; wire: string } {
  return {
    cls: r.cls || 'g',
    wire: mapTerminalColor(r.color?.trim() || undefined) ?? v('leafInk'),
  };
}

/** How the uplink's resident looks. */
export interface UplinkLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/** A route's name for the bubble: its label, else its entity's friendly name, else the id. */
function routeName(hass: HomeAssistant | undefined, r: UplinkRouteModel['route']): string {
  return r.label || str(hass?.states[r.ok_entity]?.attributes.friendly_name) || r.ok_entity;
}

/**
 * The resident's look over the routes. When every route's entity is missing, unavailable
 * or unknown it is offline and says it can't reach the first one (quiet when that one is
 * unknown). Otherwise, with a route down it is worried, and the first down route whose
 * creature has news (Wiffle: `<name>: I lost the connection`) is the bubble. With every
 * route up, or no route at all, it is happy and quiet.
 */
export function uplinkLook(
  creature: Creature,
  routes: readonly UplinkRouteModel[],
  hass: HomeAssistant | undefined,
): UplinkLook {
  const stateOf = (r: UplinkRouteModel) => hass?.states[r.route.ok_entity];
  const dead = (r: UplinkRouteModel) => moodForState(stateOf(r)?.state) === 'offline';
  if (routes.length && routes.every(dead)) {
    const first = routes[0];
    return {
      mood: 'offline',
      bubble:
        stateOf(first)?.state === 'unknown'
          ? null
          : `${routeName(hass, first.route)}: ${OFFLINE_BUBBLE}`,
    };
  }
  const down = routes.filter((r) => !r.up);
  if (!down.length) return { mood: 'happy', bubble: null };
  let bubble: string | null = null;
  for (const r of down) {
    const s = stateOf(r);
    if (dead(r)) continue;
    bubble =
      creature.say?.({ state: s?.state, attrs: s?.attributes, name: routeName(hass, r.route) }) ??
      null;
    if (bubble !== null) break;
  }
  return { mood: 'worried', bubble };
}

/**
 * Network route(s), like the terminal twin: two node bricks joined by a wire. A route that
 * is up has a wire in its colour with little packets running along it (only when motion is
 * welcome); a route that is down has a broken coral wire, the `Link broken` tag and its far
 * node in coral. Wiffle lives on the card: happy while every link is up, worried and saying
 * so when one drops. On a narrow card each route stands upright.
 */
export class BoberopiaUplinkCard extends UplinkCardLogic {
  static override cardType = 'boberopia-uplink';

  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    markupStyles,
    titleStyles,
    css`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 12px;
      }
      .verdict .g,
      .verdict .r {
        font-weight: 700;
      }
      .route {
        display: flex;
        align-items: center;
        min-width: 0;
        margin: 4px 0 12px;
      }
      .route:last-of-type {
        margin-bottom: 4px;
      }
      /* A node is a small brick: white, a thin outline and a short solid shadow. */
      .node {
        display: grid;
        flex: 0 1 40%;
        min-width: 0;
        box-sizing: border-box;
        padding: 6px 10px;
        background: #ffffff;
        border: 2px solid ${c('outline')};
        border-radius: 10px;
        box-shadow: 0 3px 0 ${c('outline')};
      }
      .node.down {
        background: ${c('peach')};
      }
      .nt {
        min-width: 0;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: ${c('muted')};
        overflow-wrap: anywhere;
      }
      .nx {
        font-size: 15px;
        font-weight: 700;
        line-height: 1.25;
      }
      /* The colour classes set their own weight; values stay bold, coral too. */
      .nx.g,
      .nx.c,
      .nx.a,
      .nx.r,
      .nx.w {
        font-weight: 700;
      }
      .ns {
        font-size: 12px;
        font-weight: 500;
        color: ${c('muted')};
      }
      .ns:empty {
        display: none;
      }
      .link {
        position: relative;
        flex: 1 1 auto;
        min-width: 56px;
        height: 34px;
        margin: 0 6px;
      }
      /* The wire: a rounded bar in the route's colour (--boberopia-wire). */
      .wire {
        position: absolute;
        left: 0;
        right: 0;
        top: 20px;
        height: 8px;
        box-sizing: border-box;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
        background: var(--boberopia-wire, #3f8a3d);
        overflow: hidden;
      }
      .wire.broken {
        border: none;
        border-radius: 0;
        background: repeating-linear-gradient(90deg, ${c('alert')} 0 6px, transparent 6px 12px);
      }
      /* The packets: a box as long as the wire whose left end carries a white dot. */
      .pk {
        position: absolute;
        inset: 0;
      }
      .pk::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #ffffff;
      }
      /* Still (reduced motion, or a broken wire), the packets are not drawn at all. */
      .pk {
        opacity: 0;
      }
      .tag {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        font-size: 11px;
        font-weight: 600;
        text-align: center;
        color: ${c('muted')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Coral text stays bold. */
      .tag.r {
        color: ${c('alert')};
        font-weight: 700;
      }
      .note {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 2px dashed ${c('beige')};
        font-size: 12px;
        font-weight: 500;
        color: ${c('muted')};
      }
      @media (prefers-reduced-motion: no-preference) {
        .wire.flow .pk {
          animation: boberopia-packet 1.6s linear infinite;
        }
        .wire.flow .pk.late {
          animation-delay: -0.8s;
        }
        @keyframes boberopia-packet {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 1;
          }
        }
        @keyframes boberopia-packet-v {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(100%);
            opacity: 1;
          }
        }
      }
      /* Narrow: each route stands upright, the wire runs down between its nodes. */
      @container (max-width: 459px) {
        .route {
          flex-direction: column;
          align-items: stretch;
        }
        .node {
          flex: 1 1 auto;
        }
        .link {
          height: 46px;
          min-width: 0;
          margin: 3px 0;
        }
        .wire {
          left: calc(50% - 4px);
          right: auto;
          top: 0;
          bottom: 0;
          width: 8px;
          height: auto;
        }
        .wire.broken {
          left: calc(50% - 2px);
          width: 4px;
          background: repeating-linear-gradient(180deg, ${c('alert')} 0 6px, transparent 6px 12px);
        }
        .tag {
          top: 50%;
          left: calc(50% + 14px);
          right: 0;
          transform: translateY(-50%);
          text-align: start;
        }
        @media (prefers-reduced-motion: no-preference) {
          .wire.flow .pk {
            animation-name: boberopia-packet-v;
          }
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /** The resident: the `creature` override when registered, else the best fit (Wiffle). */
  private resident(): Creature {
    const chosen = creatureOption(this.config);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    // An empty YAML list item (`- `) parses as null.
    const routes = (this.config.routes ?? []) as readonly (UplinkRoute | null)[];
    const id = routes.find((r) => r?.ok_entity)?.ok_entity;
    const attrs = id ? this.hass?.states[id]?.attributes : undefined;
    return creatureFor({
      cardType: BoberopiaUplinkCard.cardType,
      domain: id?.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  private renderNode(n: UplinkNodeModel, cls: string, down: boolean): TemplateResult {
    const text = nodeText(n);
    const sub = nodeSub(n);
    return html`<div class="node ${down ? 'down' : ''}">
      ${n.title ? html`<div class="nt">${n.title}</div>` : nothing}
      <div class="nx ${cls} ell" title=${text}>${text}</div>
      <div class="ns ell" title=${sub}>${sub}</div>
    </div>`;
  }

  private renderRoute(m: UplinkRouteModel): TemplateResult {
    const { route: r, up } = m;
    const { cls, wire } = routeColours(r);
    const label = up ? (r.label ?? '') : BROKEN_TAG;
    return html`<div class="route ${up ? 'up' : 'down'}">
      ${this.renderNode(m.from, cls, false)}
      <div class="link">
        <div
          class="wire ${up ? 'flow' : 'broken'}"
          style=${styleMap(up ? { '--boberopia-wire': wire } : {})}
        >
          ${up ? html`<span class="pk"></span><span class="pk late"></span>` : nothing}
        </div>
        <div class="tag ${up ? '' : 'r alarm'}" title=${label}>${label}</div>
      </div>
      ${this.renderNode(m.to, up ? cls : 'r', !up)}
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const { routes, down } = this.linkModel();
    const creature = this.resident();
    const look = uplinkLook(creature, routes, this.hass);
    // An uplink is not a device on the move: its resident stays parked.
    return html`${renderResident(creature, look.mood, { walk: false, bubble: look.bubble })}
      <div class="titled">
        <div class="title">
          <span class="title-text">${cfg.title ?? 'Uplink'}</span>
          <span class="source verdict"
            ><span class="${down ? 'r alarm' : 'g'}">${verdictText(down)}</span></span
          >
        </div>
        ${repeat(
          routes,
          (r, i) => `${i}:${r.route.ok_entity}`,
          (r) => this.renderRoute(r),
        )}
        ${cfg.note ? html`<div class="note ell" title=${cfg.note}>${cfg.note}</div>` : nothing}
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaUplinkCard.cardType,
    name: 'Boberopia Uplink',
    description: 'Routes between two nodes on a wire that breaks when the link drops, with Wiffle',
  },
  BoberopiaUplinkCard,
  DOCS_URL,
);
