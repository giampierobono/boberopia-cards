import { describe, expect, it } from 'vitest';

import { planResource, RESOURCE_PREFIX, resourceUrl } from '../tools/resource-plan.mjs';

describe('resourceUrl', () => {
  it('adds a version and epoch cache-busting query', () => {
    expect(resourceUrl('0.1.0', 1764441600)).toBe(
      '/local/boberopia/boberopia-cards.js?v=0.1.0-1764441600',
    );
  });
});

describe('planResource', () => {
  const url = resourceUrl('0.1.0', 2);

  it('creates a module resource when none of ours exists', () => {
    const others = [
      { id: 'a', url: '/hacsfiles/button-card/button-card.js', type: 'module' },
      { id: 't', url: '/local/bober-terminal/bober-terminal-cards.js?v=1', type: 'module' },
    ];
    expect(planResource(others, url)).toEqual({
      type: 'lovelace/resources/create',
      res_type: 'module',
      url,
    });
  });

  it('updates the existing boberopia resource and never another one', () => {
    const resources = [
      { id: 't', url: '/local/bober-terminal/bober-terminal-cards.js?v=1', type: 'module' },
      { id: 'b', url: '/local/boberopia/boberopia-cards.js?v=0.1.0-1', type: 'module' },
    ];
    expect(planResource(resources, url)).toEqual({
      type: 'lovelace/resources/update',
      resource_id: 'b',
      res_type: 'module',
      url,
    });
  });

  it('matches only the exact /local/boberopia/ prefix', () => {
    expect(RESOURCE_PREFIX).toBe('/local/boberopia/');
    const lookalike = [{ id: 'x', url: '/local/boberopia-old/boberopia-cards.js', type: 'module' }];
    expect(planResource(lookalike, url).type).toBe('lovelace/resources/create');
  });
});
