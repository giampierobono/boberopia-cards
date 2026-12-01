import { HeaderCardLogic, type HeaderIssue } from 'bober-core/cards/header';
import { registerCard } from 'bober-core/register';
import {
  css,
  type CSSResult,
  html,
  nothing,
  svg,
  type SVGTemplateResult,
  type TemplateResult,
  unsafeCSS,
} from 'lit';

import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { type PaletteToken, v } from '../shared/palette';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** A Home Assistant value in sentence case: underscores as spaces, a capital first letter. */
const sentence = (s: string): string => {
  const t = s.replace(/_/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** The default tagline, prompt and command when the config leaves them unset. */
export const HEADER_DEFAULTS = Object.freeze({
  tagline: 'Boberopia',
  prompt: '',
  command: 'Status',
});

/**
 * The text of an issue: a check or limit shows its message (or entity id) as typed, the
 * problems entity shows `Fault: <state>` with the state in sentence case.
 */
export function issueText(i: HeaderIssue): string {
  return i.kind === 'fault' ? `Fault: ${sentence(i.state)}` : i.text;
}

/** The one static leaf beside the title: two greens, the warm outline, no motion. */
const LEAF: SVGTemplateResult = svg`
  <path d="M4 26 Q4 8 26 4 Q26 24 4 26 Z" fill="#B5DC8A" stroke="#5A4636" stroke-width="2.2"
    stroke-linejoin="round"></path>
  <path d="M5 25 Q12 15 21 9" fill="none" stroke="#5A4636" stroke-width="1.8"
    stroke-linecap="round"></path>
  <path d="M11 18 L10 13 M15 14 L18 15" fill="none" stroke="#6CB86A" stroke-width="1.8"
    stroke-linecap="round"></path>`;

/**
 * Section header, like its terminal twin, without the terminal: the tagline and the live
 * `meta` on top, the title (the `prompt` muted, then the `command`) with one static leaf, and
 * a status line with the verdict on the left and the uptime and the timestamp on the right.
 * The card sits on a small brick ledge, which turns coral while `health_entity` is down. No
 * creature lives here, and `sweep` draws nothing: Boberopia has no view-wide effect.
 */
export class BoberopiaHeaderCard extends HeaderCardLogic {
  static override cardType = 'boberopia-header';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    css`
      /* No creature peeks over a header, so no headroom above it. */
      :host {
        padding-top: 0;
      }
      ha-card {
        /* Room at the bottom for the ledge, inside the outline. */
        padding: 12px 16px 24px;
        overflow: hidden;
        container-type: inline-size;
      }
      /* The ledge: a row of small bricks along the card's bottom edge. */
      .ledge {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 12px;
        border-top: 3px solid ${c('outline')};
        background-color: ${c('wood')};
        background-image:
          linear-gradient(90deg, ${c('outline')} 2px, transparent 2px),
          linear-gradient(
            0deg,
            transparent 5px,
            ${c('outline')} 5px,
            ${c('outline')} 6px,
            transparent 6px
          );
        background-size:
          28px 100%,
          100% 100%;
      }
      ha-card.bad .ledge {
        background-color: ${c('alert')};
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 2px 12px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${c('muted')};
      }
      .top > span {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 6px 0 8px;
      }
      .leaf {
        flex: none;
        display: block;
      }
      .title-text {
        min-width: 0;
        font-size: clamp(20px, 7cqw, 30px);
        font-weight: 700;
        line-height: 1.2;
        overflow-wrap: anywhere;
      }
      .prompt {
        color: ${c('muted')};
        font-weight: 500;
      }
      .status {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 6px 14px;
        font-size: 13px;
      }
      .verdict {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        min-width: 0;
      }
      .pill {
        flex: none;
        padding: 1px 10px;
        font-weight: 700;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
      }
      .pill.ok {
        background: ${c('mint')};
      }
      /* Coral text stays bold. */
      .pill.bad {
        background: ${c('alert')};
        color: #ffffff;
      }
      .issues {
        min-width: 0;
        color: ${c('alert')};
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      /* The uptime and the time each stay on one line; between them the stamp may wrap. */
      .stamp {
        display: flex;
        flex-wrap: wrap;
        gap: 0 6px;
        min-width: 0;
        color: ${c('muted')};
        font-weight: 500;
      }
      .stamp > span {
        white-space: nowrap;
      }
      .uptime {
        color: ${c('skyDark')};
        font-weight: 600;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /** Coral ledge only while `health_entity` exists and is not `on`, like the twin's border. */
  protected override cardClass(): string {
    return this.healthDown() ? 'bad' : '';
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const m = this.model();
    const prompt = cfg.prompt ?? HEADER_DEFAULTS.prompt;
    const verdict = m.ok
      ? html`<span class="pill ok">All good</span>`
      : html`<span class="pill bad">Needs a look</span>
          <span class="issues"
            >${m.issues.map(issueText).join(' · ') || 'Health check failed'}</span
          >`;
    const up =
      m.uptime !== null
        ? html`<span class="up">Uptime <span class="uptime">${sentence(m.uptime)}</span> ·</span>`
        : nothing;
    return html`<div class="top">
        <span>${cfg.tagline ?? HEADER_DEFAULTS.tagline}</span>
        <span class="meta">${this.metaText()}</span>
      </div>
      <div class="title">
        <svg class="leaf" viewBox="0 0 30 30" width="26" height="26" aria-hidden="true">
          ${LEAF}
        </svg>
        <span class="title-text"
          >${prompt ? html`<span class="prompt">${prompt}</span> ` : nothing}${
            cfg.command ?? HEADER_DEFAULTS.command
          }</span
        >
      </div>
      <div class="status">
        <span class="verdict">${verdict}</span
        ><span class="stamp">${up}<span class="time">${m.timeText}</span></span>
      </div>
      <span class="ledge" aria-hidden="true"></span>`;
  }
}

registerCard(
  {
    type: BoberopiaHeaderCard.cardType,
    name: 'Boberopia Header',
    description: 'A section title on a brick ledge with a leaf, the verdict and the time',
  },
  BoberopiaHeaderCard,
  DOCS_URL,
);
