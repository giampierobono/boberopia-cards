import '../creatures/index';

import {
  type Age,
  type ByteSize,
  type WgPeerModel,
  WgPeersCardLogic,
} from 'bober-core/cards/wg-peers';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import { moodForState } from '../creatures/mood';
import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption } from '../shared/small';
import { boberopiaStyles } from '../shared/styles';
import { titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const BYTE_UNIT: Record<ByteSize['power'], string> = { 0: 'B', 1: 'K', 2: 'M', 3: 'G', 4: 'T' };

const AGE_UNIT: Record<Age['unit'], string> = { second: 's', minute: 'm', hour: 'h', day: 'd' };

/** The size of a peer's head. */
export const WG_HEAD_SIZE = 24;

/** The line shown when the sensor has no peers to list. */
export const WG_EMPTY = 'WireGuard peers unavailable';

/**
 * A byte size as `B K M G T`, e.g. `1.5K`: no decimals for bytes, one above, in the
 * user's number format without grouping (see the core's `byteSize`).
 */
export const bytesText = (b: ByteSize): string => `${b.text}${BYTE_UNIT[b.power]}`;

/** An age as `Ns`, `Nm`, `Nh` or `Nd`; `Never` when there is none. */
export const ageText = (a: Age | null): string => (a ? `${a.value}${AGE_UNIT[a.unit]}` : 'Never');

/** A peer's head mood: happy while connected, asleep while idle. */
export const peerMood = (p: Pick<WgPeerModel, 'connected'>): Mood =>
  p.connected ? 'happy' : 'asleep';

const HEADS = ['Peer', 'Link', 'VPN IP', 'Endpoint', 'Handshake', 'RX / TX'];

/**
 * WireGuard peer table, like the terminal twin: one row per peer with a Wiffle head (happy
 * while the peer is live, asleep while idle), its name, a Live or Idle pill, the VPN IP, the
 * endpoint, the last handshake and the traffic. On a narrow card the head row hides and the
 * details fold into one muted line under the name. Rows are passive.
 */
export class BoberopiaWgPeersCard extends WgPeersCardLogic {
  static override cardType = 'boberopia-wg-peers';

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
      .prow {
        display: grid;
        grid-template-columns:
          ${WG_HEAD_SIZE}px minmax(0, 1.3fr) 64px 112px minmax(0, 1.4fr)
          84px minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
      }
      .prow + .prow {
        border-top: 2px dashed ${c('beige')};
      }
      .prow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${c('muted')};
      }
      .prow.head span {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pname {
        font-weight: 700;
      }
      .prow.idle .pname {
        color: ${c('muted')};
        font-weight: 600;
      }
      /* The link pill: mint and leaf ink while live, beige and muted while idle. */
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
      .pill.live {
        background: ${c('mint')};
        color: ${c('leafInk')};
      }
      .pill.idle {
        background: ${c('beige')};
        color: ${c('muted')};
        font-weight: 600;
      }
      .cell {
        min-width: 0;
        font-size: 13px;
      }
      .hs.live {
        font-weight: 700;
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
        .prow {
          grid-template-columns: ${WG_HEAD_SIZE}px minmax(0, 1fr) auto;
          row-gap: 0;
        }
        .prow > .xs {
          display: none;
        }
        .prow .sm-only {
          display: block;
          grid-column: 2 / -1;
          font-size: 12px;
        }
        .prow.head {
          display: none;
        }
        .prow.head + .prow {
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
      cardType: BoberopiaWgPeersCard.cardType,
      creature: creatureOption(this.config),
      mood,
      size: WG_HEAD_SIZE,
    });
  }

  private renderRow(p: WgPeerModel): TemplateResult {
    const on = p.connected;
    const name = p.name ?? '?';
    const ep = p.endpoint ?? '—';
    const ips = p.ips ?? '—';
    const hs = ageText(p.handshake);
    const rx = `↓${bytesText(p.rx)}`;
    const tx = `↑${bytesText(p.tx)}`;
    const rxtx = html`<span class="c">${rx}</span> <span class="a">${tx}</span>`;
    const line = `${ips} · hs ${hs} · ${rx} ${tx}`;
    return html`<div class="prow ${on ? 'live' : 'idle'}">
      ${this.head(peerMood(p))}
      <span class="pname ell" title=${name}>${name}</span>
      <span class="pill ${on ? 'live' : 'idle'}">${on ? 'Live' : 'Idle'}</span>
      <span class="cell xs c ell" title=${ips}>${ips}</span>
      <span class="cell xs d ell" title=${ep}>${ep}</span>
      <span class="cell xs hs ${on ? 'live' : 'd'}">${hs}</span>
      <span class="cell xs ell" title=${`${rx} ${tx}`}>${rxtx}</span>
      <span class="sm-only d ell" title=${line}
        ><span class="c">${ips}</span> · hs ${hs} · ${rxtx}</span
      >
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const { peers, live } = this.peersModel();
    const dead = moodForState(this.hass?.states[cfg.entity]?.state) === 'offline';
    return html`<div class="titled">
      <div class="title">
        <span class="title-text">${cfg.title || 'WireGuard peers'}</span>
        <span class="source verdict"
          ><span class="g">${live} live</span> / ${peers.length} known</span
        >
      </div>
      <div class="peers">
        <div class="prow head"><span></span>${HEADS.map((h) => html`<span>${h}</span>`)}</div>
        ${
          peers.length
            ? repeat(
                peers,
                (p, i) => `${i}:${p.name ?? ''}`,
                (p) => this.renderRow(p),
              )
            : html`<div class="empty">
                ${this.head(dead ? 'offline' : 'asleep')}<span>${WG_EMPTY}</span>
              </div>`
        }
      </div>
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaWgPeersCard.cardType,
    name: 'Boberopia WireGuard Peers',
    description:
      'WireGuard peers in rows with a Wiffle head each: link, endpoint, handshake, traffic',
  },
  BoberopiaWgPeersCard,
  DOCS_URL,
);
