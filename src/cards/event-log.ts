import '../creatures/index';

import {
  type EventLineModel,
  EventLogCardLogic,
  type EventStatus,
} from 'bober-core/cards/event-log';
import { formatClock, formatDayMonth } from 'bober-core/format';
import { registerCard } from 'bober-core/register';
import type { HassEntity, HomeAssistant } from 'bober-core/types';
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
import { titleStyles } from '../shared/title';
import { plural, sentence } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The title when the config sets none (or an empty one). */
export const DEFAULT_TITLE = 'Event log';

/** The line shown while the log has no event to list. */
export const LOG_EMPTY = 'Waiting for the first state change';

const OFFLINE_BUBBLE = "I can't read the log";

/** One rendered log line; `daySep` is set on the first line of a new day. */
export interface EventLine {
  daySep?: string;
  time: string;
  label: string;
  from: string;
  to: string;
  /** The markup colour class of the new state. */
  cls: 'g' | 'r' | 'a' | 'd';
  status: EventStatus;
}

/** The colour of a new state: leaf when good, coral when off, muted when quiet, amber else. */
export const STATUS_CLASS: Readonly<Record<EventStatus, EventLine['cls']>> = Object.freeze({
  good: 'g',
  bad: 'r',
  quiet: 'd',
  other: 'a',
});

/** A state value as shown: HA machine values in sentence case, numbers as formatted, `—` when missing. */
const valueText = (s: string | null): string => (s === null ? '—' : sentence(s));

/**
 * A line as shown: the time (with seconds) and the day in the profile of `hass`, the label
 * as the log names it (`?` when missing), from and to in sentence case (`—` when missing).
 */
export function eventLook(m: EventLineModel, hass?: HomeAssistant): EventLine {
  const line: EventLine = {
    time: formatClock(hass, m.at, true),
    label: m.label ?? '?',
    from: valueText(m.from),
    to: valueText(m.to),
    cls: STATUS_CLASS[m.status],
    status: m.status,
  };
  if (m.newDay) line.daySep = formatDayMonth(hass, m.at);
  return line;
}

/** `last Xm ago` (h, d) from the minutes since the newest event, or `no events yet`. */
export function lastAgoText(m: number | null): string {
  if (m === null) return 'no events yet';
  if (m < 60) return `last ${m}m ago`;
  if (m < 1440) return `last ${Math.round(m / 60)}h ago`;
  return `last ${Math.round(m / 1440)}d ago`;
}

/**
 * The lines with a stable key each: the time, label and new state, so a row keeps its node
 * as new events push it down; a repeated key gets `#1`, `#2`, ... so every key stays unique.
 */
export function lineKeys(lines: readonly EventLine[], models: readonly EventLineModel[]) {
  const seen = new Map<string, number>();
  return lines.map((line, i) => {
    const base = `${models[i].at.getTime()}|${line.label}|${line.to}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return { key: n ? `${base}#${n}` : base, line };
  });
}

/** How the log's resident looks. */
export interface EventLogLook {
  mood: Mood;
  /** What Quillow says, or `null`: only a missing or unavailable log gets a bubble. */
  bubble: string | null;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * Quillow's look for the log sensor: offline when it is missing or unavailable, and says so;
 * offline and quiet when unknown; asleep while there is no event; happy otherwise.
 */
export function eventLogLook(
  stateObj: HassEntity | undefined,
  id: string,
  lines: number,
): EventLogLook {
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    const name = str(stateObj?.attributes.friendly_name) || id;
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
    };
  }
  return { mood: lines ? 'happy' : 'asleep', bubble: null };
}

/**
 * Log of state changes, like the terminal twin: one row per event, newest first, with a day
 * label where the day changes. Each row has a status bullet (leaf when good, coral when off,
 * beige when quiet, butter otherwise), the time, the name and the change from → to. The log
 * scrolls inside its box. Quillow lives on the card, parked. Rows are passive.
 */
export class BoberopiaEventLogCard extends EventLogCardLogic {
  static override cardType = 'boberopia-event-log';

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
      .log {
        max-height: 420px;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: ${c('beige')} transparent;
      }
      .log .row {
        display: grid;
        grid-template-columns: 14px var(--boberopia-time-w, 8ch) minmax(0, 1fr) auto;
        grid-template-areas: 'dot time label arrow';
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 30px;
        padding: 3px 6px;
        box-sizing: border-box;
        font-size: 13px;
        border-radius: 8px;
      }
      .row + .row {
        border-top: 2px dashed ${c('beige')};
      }
      .row.bad {
        background: ${c('peach')};
      }
      /* The status bullet: a small round brick in the colour of the new state. */
      .dot {
        grid-area: dot;
        width: 12px;
        height: 12px;
        box-sizing: border-box;
        border: 2px solid ${c('outline')};
        border-radius: 50%;
        background: ${c('butter')};
      }
      .dot.good {
        background: ${c('fine')};
      }
      .dot.bad {
        background: ${c('alert')};
      }
      .dot.quiet {
        background: ${c('beige')};
      }
      .time {
        grid-area: time;
        white-space: nowrap;
        font-variant-numeric: tabular-nums;
      }
      .label {
        grid-area: label;
        font-weight: 700;
      }
      .arrow {
        grid-area: arrow;
        text-align: right;
      }
      .arrow .r {
        font-weight: 700;
      }
      /* The day label: a small beige pill between the rows of two days. */
      .daysep {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 8px 0 4px;
        font-size: 12px;
        font-weight: 600;
        color: ${c('muted')};
      }
      .daysep::after {
        content: '';
        flex: 1;
        border-top: 2px dashed ${c('beige')};
      }
      .daysep span {
        padding: 0 8px;
        background: ${c('beige')};
        border: 2px solid ${c('outline')};
        border-radius: 999px;
      }
      .daysep + .row {
        border-top: none;
      }
      .empty {
        color: ${c('muted')};
        font-weight: 500;
      }
      /* Narrow: the name and the time on the first line, the change under the name. */
      @container (max-width: 399px) {
        .log .row {
          grid-template-columns: 14px minmax(0, 1fr) auto;
          grid-template-areas:
            'dot label time'
            '. arrow arrow';
          row-gap: 0;
        }
        .arrow {
          text-align: left;
          font-size: 12px;
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /** The resident: the `creature` override when registered, else the best fit (Quillow). */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = creatureOption(this.config);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaEventLogCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  private renderLine(l: EventLine): TemplateResult {
    const change = `${l.from} → ${l.to}`;
    return html`${l.daySep ? html`<div class="daysep"><span>${l.daySep}</span></div>` : nothing}
      <div class="row ${l.cls === 'r' ? 'bad' : ''}">
        <span class="dot ${l.status}" aria-hidden="true"></span>
        <span class="d time">${l.time}</span>
        <span class="label ell" title=${l.label}>${l.label}</span>
        <span class="arrow ell" title=${change}
          ><span class="d">${l.from} →</span> <span class="to ${l.cls}">${l.to}</span></span
        >
      </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const log = this.logModel(Date.now());
    const lines = log.lines.map((m) => eventLook(m, this.hass));
    const keyedLines = lineKeys(lines, log.lines);
    const stateObj = this.stateObj(cfg.entity);
    const look = eventLogLook(stateObj, cfg.entity, lines.length);
    // One time column for the whole card, so the rows line up.
    const timeWidth = Math.max(8, ...lines.map((l) => l.time.length));
    const box = styleMap({ '--boberopia-time-w': `${timeWidth}ch` });
    const creature = this.resident(cfg.entity, stateObj);
    return html`${renderResident(creature, look.mood, {
        bubble: look.bubble,
        cue: creature.id === 'quillow' ? keyedLines[0]?.key : undefined,
      })}
      <div class="titled">
        <div class="title">
          <span class="title-text">${cfg.title || DEFAULT_TITLE}</span>
          <span class="source"
            >${plural(lines.length, 'event')} · ${lastAgoText(log.lastMinutes)}</span
          >
        </div>
        <div class="log" style=${box}>
          ${
            lines.length
              ? repeat(
                  keyedLines,
                  (x) => x.key,
                  (x) => this.renderLine(x.line),
                )
              : html`<div class="empty">${LOG_EMPTY}</div>`
          }
        </div>
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaEventLogCard.cardType,
    name: 'Boberopia Event Log',
    description: 'A log of state changes with day labels and a status bullet per row, with Quillow',
  },
  BoberopiaEventLogCard,
  DOCS_URL,
);
