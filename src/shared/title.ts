import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';

import { type PaletteToken, v } from './palette';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/**
 * The title row of a data card: a bold title with its source on the right. The row sits in
 * a `.titled` box, an inline-size container, so on a narrow card the source drops under the
 * title.
 */
export const titleStyles = css`
  .titled {
    container-type: inline-size;
    min-width: 0;
  }
  .title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    column-gap: 12px;
    row-gap: 2px;
    margin-bottom: 10px;
    padding-bottom: 8px;
    border-bottom: 2px dashed ${c('beige')};
  }
  .title-text {
    min-width: 0;
    font-size: 1.15em;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .source {
    min-width: 0;
    margin-inline-start: auto;
    font-size: 0.9em;
    font-weight: 500;
    color: ${c('muted')};
    text-align: end;
    overflow-wrap: anywhere;
  }
  @container (max-width: 279px) {
    .source {
      flex-basis: 100%;
      margin-inline-start: 0;
      text-align: start;
    }
  }
`;

/** The title row; the source is left out when empty. */
export function renderTitleRow(title: string, source: string | undefined): TemplateResult {
  const src = source?.trim();
  return html`<div class="title">
    <span class="title-text">${title}</span>
    ${src ? html`<span class="source">${src}</span>` : nothing}
  </div>`;
}
