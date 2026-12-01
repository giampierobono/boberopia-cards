import '../creatures/index';

import {
  type DockerRowKind,
  type DockerRowModel,
  DockerTableCardLogic,
  type DockerTableModel,
} from 'bober-core/cards/docker-table';
import { registerCard } from 'bober-core/register';
import type { HassEntity } from 'bober-core/types';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { creatureOption } from '../shared/small';
import { boberopiaStyles, bubbleStyles, creatureStyles } from '../shared/styles';
import { titleStyles } from '../shared/title';
import { sentence } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

/** The size of a container's head. */
export const DOCKER_HEAD_SIZE = 24;

/** The line shown when there is no container to list. */
export const DOCKER_EMPTY = 'No container data';

/** Filled cells (0..8) of a CPU bar of 8 cells that is full at 25%, like the twin's. */
export function cpuCells(cpu: number): number {
  return Math.max(0, Math.min(8, Math.round((cpu / 25) * 8)));
}

/** The colour class of a row's state: coral on a fault, leaf while running, else muted. */
export const STATE_CLASS: Readonly<Record<DockerRowKind, string>> = Object.freeze({
  fault: 'r',
  running: 'g',
  other: 'd',
});

/** A container's state in sentence case (`Running`, `Exited`), `?` when it has none. */
export const stateText = (r: Pick<DockerRowModel, 'state'>): string =>
  r.state ? sentence(r.state) : '?';

/** A container's health in sentence case, `—` when it has none. */
export const healthText = (r: Pick<DockerRowModel, 'healthText'>): string =>
  r.healthText ? sentence(r.healthText) : '—';

/** A row's head mood: happy while running and fine, worried otherwise (stopped or faulty). */
export const rowMood = (r: Pick<DockerRowModel, 'running' | 'bad'>): Mood =>
  r.running && !r.bad ? 'happy' : 'worried';

/**
 * The rows with a stable key each: the container name, so a head keeps its row when the
 * order changes; a repeated name gets `#1`, `#2`, ... so every key stays unique.
 */
export function rowKeys<T extends { name: string }>(rows: readonly T[]): { key: string; row: T }[] {
  const seen = new Map<string, number>();
  return rows.map((row) => {
    const n = seen.get(row.name) ?? 0;
    seen.set(row.name, n + 1);
    return { key: n ? `${row.name}#${n}` : row.name, row };
  });
}

const plural = (n: number, word: string): string => `${n} ${word}${n === 1 ? '' : 's'}`;

/** How the table's resident looks. */
export interface DockerLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look for the containers sensor. Missing or unavailable is offline and says
 * so; unknown, or a sensor with no container to list, is offline and quiet. Otherwise it is
 * worried when a container is at fault (restarting or unhealthy) or its own `say()` has
 * news, and happy when everything runs fine. A stopped container worries only its own head.
 */
export function dockerLook(
  creature: Creature,
  m: DockerTableModel,
  stateObj: HassEntity | undefined,
  id: string,
): DockerLook {
  const name = str(stateObj?.attributes.friendly_name) || id;
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
    };
  }
  if (!m.rows.length) return { mood: 'offline', bubble: null };
  const bubble = creature.say?.({ state, attrs: stateObj?.attributes, name }) ?? null;
  return { mood: m.summary.faults || bubble !== null ? 'worried' : 'happy', bubble };
}

const HEADS = ['#', '', 'Container', 'State', 'Health', 'CPU', 'Mem', 'Status'];

/**
 * Docker process table, like the terminal twin: faults first, then running, then by CPU.
 * Each row has a Rackoon head (happy while running, worried when stopped or at fault), the
 * name, the state, the health, a CPU bar, the memory and Docker's status line. Rackoon lives
 * on the card and frets when a container is at fault. On a narrow card the head row hides and
 * the numbers fold into one muted line under the name. Rows are passive.
 */
export class BoberopiaDockerTableCard extends DockerTableCardLogic {
  static override cardType = 'boberopia-docker-table';

  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    headStyles,
    markupStyles,
    titleStyles,
    css`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 12px;
      }
      .summary .g,
      .summary .r,
      .summary .w,
      .summary .c {
        font-weight: 700;
      }
      .drow {
        display: grid;
        grid-template-columns:
          22px ${DOCKER_HEAD_SIZE}px minmax(0, 1.6fr) 104px 76px minmax(0, 1.3fr)
          64px minmax(0, 1.2fr);
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
        border-radius: 8px;
      }
      .drow + .drow {
        border-top: 2px dashed ${c('beige')};
      }
      .drow.bad {
        background: ${c('peach')};
      }
      .drow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${c('muted')};
      }
      .drow.head span {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .dname {
        font-weight: 700;
      }
      .drow.other .dname {
        color: ${c('muted')};
        font-weight: 600;
      }
      .mark {
        font-weight: 700;
      }
      .state {
        white-space: nowrap;
        font-size: 13px;
      }
      .state.r {
        font-weight: 700;
      }
      /* The CPU bar: a small rounded track that fills leaf green, full at 25%. */
      .cpu {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .bar {
        flex: 0 1 56px;
        min-width: 24px;
        height: 8px;
        box-sizing: border-box;
        background: #ffffff;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
        overflow: hidden;
      }
      .fill {
        display: block;
        height: 100%;
        background: ${c('fine')};
      }
      .sm-only {
        display: none;
      }
      .empty {
        color: ${c('muted')};
        font-weight: 500;
      }
      /* Narrow: head, name and state on the first line; the numbers below, muted. */
      @container (max-width: 599px) {
        .drow {
          grid-template-columns: ${DOCKER_HEAD_SIZE}px minmax(0, 1fr) auto;
          row-gap: 0;
        }
        .drow > .xs {
          display: none;
        }
        .drow .sm-only {
          display: block;
          grid-column: 2 / -1;
          font-size: 12px;
        }
        .drow.head {
          display: none;
        }
        .drow.head + .drow {
          border-top: none;
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /** The resident: the `creature` override when registered, else the best fit (Rackoon). */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = creatureOption(this.config);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaDockerTableCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  private renderRow(r: DockerRowModel, i: number): TemplateResult {
    const cls = STATE_CLASS[r.kind];
    const health = healthText(r);
    const cpu = `${r.cpuText}%`;
    const mem = `${r.memText}M`;
    const k = cpuCells(r.cpu);
    const head = renderEntityHead(this.hass, {
      entity: this.config.containers_entity,
      cardType: BoberopiaDockerTableCard.cardType,
      creature: creatureOption(this.config),
      mood: rowMood(r),
      size: DOCKER_HEAD_SIZE,
    });
    const line = `cpu ${cpu} · mem ${mem} · ${health} · ${r.status}`;
    return html`<div class="drow ${r.kind} ${r.bad ? 'bad' : ''}">
      <span class="cell xs d num">${String(i + 1).padStart(2, '0')}</span>
      ${head}
      <span class="cell dname ell" title=${r.name}
        >${r.bad ? html`<span class="mark r alarm">▲</span> ` : nothing}${r.name}</span
      >
      <span class="state ${cls} ${r.bad ? 'alarm' : ''}">● ${stateText(r)}</span>
      <span class="cell xs d ell" title=${health}>${health}</span>
      <span class="cell xs cpu"
        ><span class="bar" data-cells=${k}
          ><span class="fill" style=${styleMap({ width: `${k * 12.5}%` })}></span></span
        ><span class="w num">${cpu}</span></span
      >
      <span class="cell xs c num">${mem}</span>
      <span class="cell xs d ell" title=${r.status}>${r.status}</span>
      <span class="sm-only d ell" title=${line}
        >cpu <span class="w">${cpu}</span> · mem <span class="c">${mem}</span> · ${health} ·
        ${r.status}</span
      >
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const id = cfg.containers_entity;
    const m = this.tableModel();
    const { rows, summary: s } = m;
    const stateObj = this.stateObj(id);
    const creature = this.resident(id, stateObj);
    const look = dockerLook(creature, m, stateObj, id);
    // A table is not a device on the move: its resident stays parked.
    return html`${renderResident(creature, look.mood, { walk: false, bubble: look.bubble })}
      <div class="titled">
        <div class="title">
          <span class="title-text">${cfg.title || 'Containers'}</span>
          <span class="source summary"
            >${plural(s.total, 'container')} · <span class="g">${s.running} up</span> ·
            ${
              s.faults
                ? html`<span class="r alarm">${plural(s.faults, 'fault')}</span>`
                : 'no faults'
            }
            · cpu <span class="w">${m.cpuSumText}%</span> · mem
            <span class="c">${m.memSumGiBText}G</span></span
          >
        </div>
        <div class="procs">
          <div class="drow head">${HEADS.map((h) => html`<span>${h}</span>`)}</div>
          ${
            rows.length
              ? repeat(
                  rowKeys(rows),
                  (x) => x.key,
                  (x, i) => this.renderRow(x.row, i),
                )
              : html`<div class="empty">${DOCKER_EMPTY}</div>`
          }
        </div>
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaDockerTableCard.cardType,
    name: 'Boberopia Docker Table',
    description: 'Containers in rows with a Rackoon head each, faults first, then by CPU',
  },
  BoberopiaDockerTableCard,
  DOCS_URL,
);
