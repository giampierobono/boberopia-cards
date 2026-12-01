import '../creatures/index';

import { type ContainerModel, RestartButtonCardLogic } from 'bober-core/cards/restart-button';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, type TemplateResult, unsafeCSS } from 'lit';

import { moodForState } from '../creatures/mood';
import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { accentStyle, brickCardStyles, creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';
import { mapTerminalColor } from '../shared/terminal-map';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The details line of a container: `cls` and `text` are the state, `sub` the muted rest. */
export interface ContainerDetails {
  cls: 'running' | 'alarm' | 'other';
  text: string;
  sub: string;
}

const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * `Running / healthy · cpu X% · NM · uptime`: the state is coral on alarm (restarting or
 * unhealthy), green when running, muted otherwise; missing numbers are `--`.
 */
export function containerLook(m: ContainerModel): ContainerDetails {
  const cpu = m.cpuText === null ? '--' : `${m.cpuText}%`;
  const mem = m.memText === null ? '--' : `${m.memText}M`;
  return {
    cls: m.status,
    text: `${capitalize(m.state)}${m.health ? ` / ${m.health}` : ''}`,
    sub: ` · cpu ${cpu} · ${mem}${m.uptime ? ` · ${m.uptime}` : ''}`,
  };
}

/**
 * Rebootle's mood: offline when the containers sensor is missing or unavailable or the
 * container is not listed, worried on alarm, happy while running, else asleep.
 */
export function restartMood(m: ContainerModel, containersState: string | undefined): Mood {
  if (moodForState(containersState) === 'offline' || m.state === 'unknown') return 'offline';
  if (m.status === 'alarm') return 'worried';
  return m.status === 'running' ? 'happy' : 'asleep';
}

/**
 * Container restart button, like its terminal twin: a brick with Rebootle's head, the name
 * and a live `state · cpu · memory · uptime` line. It never restarts anything itself: a tap
 * runs the configured `tap_action` (with Home Assistant's confirmation), a hold opens the
 * containers sensor. While the container restarts or is unhealthy the brick turns peach and
 * Rebootle is worried.
 */
export class BoberopiaRestartButtonCard extends RestartButtonCardLogic {
  static override cardType = 'boberopia-restart-button';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    brickCardStyles,
    css`
      ha-card.brick-btn {
        grid-template-areas: 'i n' 'i details';
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        row-gap: 1px;
        align-content: center;
        min-height: 50px;
      }
      ha-card.brick-btn.alarm {
        background: ${c('peach')};
      }
      .entity-head {
        grid-area: i;
      }
      .name {
        grid-area: n;
        align-self: end;
      }
      .details {
        grid-area: details;
        min-width: 0;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.25;
        color: ${c('muted')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .st-running {
        color: ${c('leafInk')};
        font-weight: 700;
      }
      /* Coral text stays bold. */
      .st-alarm {
        color: ${c('alert')};
        font-weight: 700;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  protected override cardClass(): string {
    const m = this.model();
    const dead = restartMood(m, this.stateObj(this.config.containers_entity)?.state) === 'offline';
    // A dead card is only dead: a stale alarm from a sensor that cannot be read is not news.
    return `brick-btn ${dead ? 'dead' : m.status === 'alarm' ? 'alarm' : ''}`;
  }

  protected override cardStyle(): Readonly<Record<string, string>> {
    const border = mapTerminalColor(this.config.border_color?.trim() || undefined);
    return {
      ...accentStyle(this.config.icon_color),
      ...(border ? { 'border-color': border } : {}),
    };
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const m = this.model();
    const d = containerLook(m);
    return html`${renderEntityHead(this.hass, {
        entity: cfg.containers_entity,
        icon: cfg.icon || undefined,
        cardType: BoberopiaRestartButtonCard.cardType,
        creature: creatureOption(cfg),
        mood: restartMood(m, this.stateObj(cfg.containers_entity)?.state),
      })}
      <span class="name small-name" title=${cfg.name ?? ''}>${cfg.name ?? ''}</span>
      <span class="details" title=${`${d.text}${d.sub}`}
        ><span class="st-${d.cls}">${d.text}</span><span class="sub">${d.sub}</span></span
      >`;
  }
}

registerCard(
  {
    type: BoberopiaRestartButtonCard.cardType,
    name: 'Boberopia Restart Button',
    description: 'A container restart brick with Rebootle, its live state, cpu, memory and uptime',
  },
  BoberopiaRestartButtonCard,
  DOCS_URL,
);
