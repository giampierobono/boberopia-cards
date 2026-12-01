import { defineDashboardStrategy } from 'bober-core/strategy/dashboard';

import { DOCS_URL } from '../shared/docs';
import { BOBEROPIA_COPY } from './copy';

/** `custom:boberopia`: a dashboard of one Home view plus one view per area (and Other). */
defineDashboardStrategy({
  type: 'boberopia',
  // The core joins the prefix and the card name with a dash: `custom:boberopia-header`.
  cardPrefix: 'boberopia',
  docsUrl: DOCS_URL,
  name: 'Boberopia',
  description: 'A cozy dashboard built from your areas and devices',
  copy: BOBEROPIA_COPY,
  // Same as the terminal; the Boberopia header accepts `sweep` and draws nothing for it.
  headerExtras: { sweep: true },
});
