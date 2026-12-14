import '../creatures/index';

import { type LanDeviceModel, LanDevicesCardLogic } from 'bober-core/cards/lan-devices';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption } from '../shared/small';
import { boberopiaStyles } from '../shared/styles';
import { titleStyles } from '../shared/title';
import { ageText } from './wg-peers';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The size of a device's head. */
export const LAN_HEAD_SIZE = 24;

const HEADS = ['IP', 'Device', 'Kind', 'Vendor', 'State', 'Seen'];

/**
 * Table of the devices on the LAN, like the terminal twin: one row per device with a Wiffle
 * head (happy while it is online, asleep while it is not), its address, name, kind, maker, an
 * Online or Offline pill and its last answer. On a narrow card the head row hides and the
 * details fold into one muted line under the name. Rows are passive.
 */
export class BoberopiaLanDevicesCard extends LanDevicesCardLogic {
  static override cardType = 'boberopia-lan-devices';

  static override styles = [
    boberopiaStyles,
    headStyles,
    markupStyles,
    titleStyles,
    css`
      /* Heads live in the rows; no creature peeks over the card, so no headroom. */
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .verdict .g {
        font-weight: 700;
      }
      .drow {
        display: grid;
        grid-template-columns:
          ${LAN_HEAD_SIZE}px 112px minmax(0, 1.4fr) 76px
          minmax(0, 1.2fr) 78px 48px;
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
      }
      .drow + .drow {
        border-top: 2px dashed ${c('beige')};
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
      .dname {
        font-weight: 700;
      }
      .drow.off .dname {
        color: ${c('muted')};
        font-weight: 600;
      }
      /* The state pill: mint and leaf ink while online, beige and muted while offline. */
      .pill {
        justify-self: start;
        padding: 1px 8px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.4;
        white-space: nowrap;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
      }
      .pill.on {
        background: ${c('mint')};
        color: ${c('leafInk')};
      }
      .pill.off {
        background: ${c('beige')};
        color: ${c('muted')};
        font-weight: 600;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .dname.unnamed {
        font-style: italic;
        color: ${c('muted')};
      }
      .sm-only {
        display: none;
      }
      .empty {
        display: flex;
        align-items: center;
        gap: 8px;
        color: ${c('muted')};
        font-weight: 500;
      }
      /* Narrow: head, name and pill on the first line; the details below, muted. */
      @container (max-width: 599px) {
        .drow {
          grid-template-columns: ${LAN_HEAD_SIZE}px minmax(0, 1fr) auto;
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

  private head(mood: Mood): TemplateResult {
    return renderEntityHead(this.hass, {
      entity: this.config.entity,
      cardType: BoberopiaLanDevicesCard.cardType,
      creature: creatureOption(this.config),
      mood,
      size: LAN_HEAD_SIZE,
    });
  }

  private renderRow(d: LanDeviceModel, stale: boolean): TemplateResult {
    const on = d.online;
    const state = on ? 'on' : 'off';
    const seen = ageText(d.seen);
    const ip = d.ip ?? '—';
    const tip = [d.name, d.mac].filter(Boolean).join(' · ');
    const more = [d.kind, `seen ${seen}`, d.vendor].filter(Boolean).join(' · ');
    return html`<div class="drow ${state}">
      ${this.head(stale ? 'offline' : on ? 'happy' : 'asleep')}
      <span class="cell xs c ell">${ip}</span>
      <span class="dname ell ${d.name ? '' : 'unnamed'}" title=${tip}>${d.name ?? 'Unnamed'}</span>
      <span class="cell xs d ell">${d.kind ?? '—'}</span>
      <span class="cell xs d ell" title=${d.vendor ?? ''}>${d.vendor ?? '—'}</span>
      <span class="pill ${state}">${on ? 'Online' : 'Offline'}</span>
      <span class="cell xs d">${seen}</span>
      <span class="sm-only d ell" title=${`${ip} · ${more}`}
        ><span class="c">${ip}</span> · ${more}</span
      >
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const { devices, online, stale } = this.devicesModel();
    return html`<div class="titled">
      <div class="title">
        <span class="title-text">${this.config.title || 'Devices at home'}</span>
        <span class="source verdict"
          >${
            stale
              ? html`<span class="r">Scan stopped</span>`
              : html`<span class="g">${online} online</span> / ${devices.length} known`
          }</span
        >
      </div>
      <div class="devices">
        <div class="drow head"><span></span>${HEADS.map((h) => html`<span>${h}</span>`)}</div>
        ${
          devices.length
            ? repeat(
                devices,
                (d, i) => d.mac ?? i,
                (d) => this.renderRow(d, stale),
              )
            : html`<div class="empty">
                ${this.head(stale ? 'offline' : 'asleep')}<span>No devices found</span>
              </div>`
        }
      </div>
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaLanDevicesCard.cardType,
    name: 'Boberopia LAN Devices',
    description:
      'Devices on the network in rows with a Wiffle head each: address, name, maker, last answer',
  },
  BoberopiaLanDevicesCard,
  DOCS_URL,
);
