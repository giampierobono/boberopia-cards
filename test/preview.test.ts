import { describe, expect, it, vi } from 'vitest';

import {
  assertSafeTarget,
  buildDashboardRequest,
  guardMessage,
  main,
  PREVIEW_URL_PATH,
  runPreview,
  validatePreview,
} from '../tools/preview.mjs';

const doc = () => ({
  views: [
    {
      title: 'Boberopia',
      path: 'home',
      cards: [{ type: 'custom:boberopia-covers', rows: [{ entity: 'cover.example' }] }],
    },
  ],
});

describe('buildDashboardRequest', () => {
  it('creates only the admin-only boberopia-preview storage dashboard', () => {
    expect(buildDashboardRequest()).toEqual({
      type: 'lovelace/dashboards/create',
      url_path: 'boberopia-preview',
      title: 'Boberopia',
      icon: 'mdi:flower',
      require_admin: true,
      show_in_sidebar: true,
      mode: 'storage',
    });
    expect(PREVIEW_URL_PATH).toBe('boberopia-preview');
  });
});

describe('assertSafeTarget', () => {
  it('accepts boberopia-preview', () => {
    expect(() => assertSafeTarget('boberopia-preview')).not.toThrow();
  });

  it.each(['house-dashboard', '', 'lovelace', 'boberopia-preview2', ' boberopia-preview', null])(
    'refuses %j',
    (urlPath) => {
      expect(() => assertSafeTarget(urlPath)).toThrow();
    },
  );
});

describe('validatePreview', () => {
  it('accepts boberopia and core cards, nested ones included', () => {
    const d = doc();
    d.views[0].cards.push(
      { type: 'entities', rows: [] },
      { type: 'vertical-stack', cards: [{ type: 'custom:boberopia-covers' }] } as never,
      { type: 'conditional', conditions: [], card: { type: 'tile' } } as never,
    );
    expect(() => validatePreview(d)).not.toThrow();
  });

  it('allows a third-party custom card', () => {
    const d = doc();
    d.views[0].cards.push({ type: 'custom:button-card' } as never);
    expect(() => validatePreview(d)).not.toThrow();
  });

  it('accepts a sections view and checks the cards inside it', () => {
    const d = {
      views: [
        {
          type: 'sections',
          sections: [
            { type: 'grid', cards: [{ type: 'custom:boberopia-covers' }, { type: 'tile' }] },
            { type: 'grid', cards: [{ type: 'custom:button-card' }] },
          ],
        },
      ],
    };
    expect(() => validatePreview(d)).not.toThrow();
  });

  it('still refuses a bober-terminal card inside a section, nested or not', () => {
    const flat = { views: [{ sections: [{ cards: [{ type: 'custom:bober-terminal-covers' }] }] }] };
    expect(() => validatePreview(flat)).toThrow(/sections\[0\]\.cards\[0\].*bober-terminal/);
    const nested = {
      views: [
        {
          sections: [
            {
              cards: [{ type: 'vertical-stack', cards: [{ type: 'custom:bober-terminal-tile' }] }],
            },
          ],
        },
      ],
    };
    expect(() => validatePreview(nested)).toThrow(/bober-terminal/);
  });

  it('refuses a section without a cards list', () => {
    expect(() => validatePreview({ views: [{ sections: [{ type: 'grid' }] }] })).toThrow(
      /sections\[0\].*cards/,
    );
  });

  it('refuses a document without views', () => {
    expect(() => validatePreview({})).toThrow(/views/);
    expect(() => validatePreview({ views: [] })).toThrow(/views/);
    expect(() => validatePreview(null)).toThrow(/views/);
  });

  it('refuses a view without a cards list', () => {
    expect(() => validatePreview({ views: [{ title: 'x' }] })).toThrow(/cards/);
  });

  it('refuses a card without a type', () => {
    expect(() => validatePreview({ views: [{ cards: [{ entity: 'cover.x' }] }] })).toThrow(/type/);
  });

  it('refuses a forgotten custom:bober-terminal-covers', () => {
    const d = doc();
    d.views[0].cards[0].type = 'custom:bober-terminal-covers';
    expect(() => validatePreview(d)).toThrow(/bober-terminal/);
  });

  it('finds a terminal card nested inside a stack', () => {
    const d = {
      views: [
        {
          cards: [{ type: 'vertical-stack', cards: [{ type: 'custom:bober-terminal-tile' }] }],
        },
      ],
    };
    expect(() => validatePreview(d)).toThrow(/bober-terminal/);
  });
});

describe('guardMessage', () => {
  it('allows list, our create and our config save', () => {
    expect(() => guardMessage({ type: 'lovelace/dashboards/list' })).not.toThrow();
    expect(() => guardMessage(buildDashboardRequest())).not.toThrow();
    expect(() =>
      guardMessage({ type: 'lovelace/config/save', url_path: 'boberopia-preview', config: {} }),
    ).not.toThrow();
  });

  it.each([
    { type: 'lovelace/dashboards/delete', dashboard_id: 'boberopia_preview' },
    { type: 'lovelace/config/delete', url_path: 'boberopia-preview' },
    { type: 'lovelace/config/save', url_path: 'house-dashboard', config: {} },
    { type: 'lovelace/config/save', config: {} },
    { ...buildDashboardRequest(), url_path: 'house-dashboard' },
    { ...buildDashboardRequest(), require_admin: false },
    { ...buildDashboardRequest(), show_in_sidebar: false },
    { type: 'call_service', domain: 'frontend', service: 'set_theme' },
  ])('refuses %j', (msg) => {
    expect(() => guardMessage(msg)).toThrow();
  });

  it('allows an update only for the known preview dashboard id', () => {
    const update = {
      type: 'lovelace/dashboards/update',
      dashboard_id: 'p1',
      title: 'Boberopia',
      icon: 'mdi:flower',
      require_admin: true,
      show_in_sidebar: true,
    };
    expect(() => guardMessage(update, 'p1')).not.toThrow();
    expect(() => guardMessage(update, 'other')).toThrow();
    expect(() => guardMessage(update)).toThrow();
    expect(() => guardMessage({ ...update, require_admin: false }, 'p1')).toThrow();
  });
});

describe('runPreview', () => {
  const house = { id: 'h1', url_path: 'house-dashboard', mode: 'storage', require_admin: false };

  it('creates the dashboard when missing, then saves the config', async () => {
    const send = vi.fn((msg: { type: string }) =>
      Promise.resolve(msg.type === 'lovelace/dashboards/list' ? [house] : null),
    );
    const result = await runPreview({ doc: doc(), send });
    expect(send.mock.calls.map(([m]) => m)).toEqual([
      { type: 'lovelace/dashboards/list' },
      buildDashboardRequest(),
      { type: 'lovelace/config/save', url_path: 'boberopia-preview', config: doc() },
    ]);
    expect(result).toEqual({ dashboard: 'created', views: 1 });
  });

  it('leaves a matching dashboard alone and only saves the config', async () => {
    const ours = {
      id: 'p1',
      url_path: 'boberopia-preview',
      mode: 'storage',
      title: 'Boberopia',
      icon: 'mdi:flower',
      require_admin: true,
      show_in_sidebar: true,
    };
    const send = vi.fn((msg: { type: string }) =>
      Promise.resolve(msg.type === 'lovelace/dashboards/list' ? [house, ours] : null),
    );
    const result = await runPreview({ doc: doc(), send });
    expect(send.mock.calls.map(([m]) => m.type)).toEqual([
      'lovelace/dashboards/list',
      'lovelace/config/save',
    ]);
    expect(result.dashboard).toBe('unchanged');
  });

  it('restores admin-only on our dashboard if it drifted', async () => {
    const ours = {
      id: 'p1',
      url_path: 'boberopia-preview',
      mode: 'storage',
      title: 'Boberopia',
      icon: 'mdi:flower',
      require_admin: false,
      show_in_sidebar: true,
    };
    const send = vi.fn((msg: { type: string }) =>
      Promise.resolve(msg.type === 'lovelace/dashboards/list' ? [ours] : null),
    );
    const result = await runPreview({ doc: doc(), send });
    expect(send.mock.calls[1][0]).toEqual({
      type: 'lovelace/dashboards/update',
      dashboard_id: 'p1',
      title: 'Boberopia',
      icon: 'mdi:flower',
      require_admin: true,
      show_in_sidebar: true,
    });
    expect(result.dashboard).toBe('updated');
  });

  it('refuses a yaml-mode dashboard on our url_path without writing', async () => {
    const ours = { id: 'p1', url_path: 'boberopia-preview', mode: 'yaml', require_admin: true };
    const send = vi.fn(() => Promise.resolve([ours]));
    await expect(runPreview({ doc: doc(), send })).rejects.toThrow(/storage/);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('writes nothing when the document is invalid', async () => {
    const send = vi.fn(() => Promise.resolve([]));
    await expect(
      runPreview({ doc: { views: [{ cards: [{ type: 'custom:bober-terminal-covers' }] }] }, send }),
    ).rejects.toThrow();
    expect(send).not.toHaveBeenCalled();
  });

  it('stops on the first API error', async () => {
    const send = vi.fn(() => Promise.reject(new Error('Unauthorized')));
    await expect(runPreview({ doc: doc(), send })).rejects.toThrow('Unauthorized');
    expect(send).toHaveBeenCalledTimes(1);
  });
});

describe('main', () => {
  const TOKEN = 'sekret-token-123';
  const env = { HA_URL: 'http://ha.local:8123', HA_TOKEN: TOKEN };
  const yamlText =
    'views:\n  - title: Boberopia\n    path: home\n    cards:\n      - type: custom:boberopia-covers\n';

  const io = () => {
    const lines: string[] = [];
    return {
      lines,
      out: (s: string) => lines.push(s),
      err: (s: string) => lines.push(s),
    };
  };

  it('fails closed without HA_URL or HA_TOKEN', async () => {
    const log = io();
    const connect = vi.fn();
    expect(
      await main({ env: { HA_URL: 'http://x' }, connect, readText: () => yamlText, ...log }),
    ).toBe(1);
    expect(connect).not.toHaveBeenCalled();
  });

  it('never prints the token, even when an error echoes it', async () => {
    const log = io();
    // Home Assistant rejects with a plain { code, message } object, not an Error.
    const haError = {
      code: 'unauthorized',
      message: `bad Authorization: Bearer ${TOKEN}`,
    } as unknown as Error;
    const connect = vi.fn(() =>
      Promise.resolve({
        sendMessagePromise: () => Promise.reject(haError),
        close: vi.fn(),
      }),
    );
    expect(await main({ env, connect, readText: () => yamlText, ...log })).toBe(1);
    expect(log.lines.join('\n')).not.toContain(TOKEN);
    expect(log.lines.join('\n')).toContain('***');
  });

  it('never prints the token when the connection fails', async () => {
    const log = io();
    const connect = vi.fn(() => Promise.reject(new Error(`token ${TOKEN} refused`)));
    expect(await main({ env, connect, readText: () => yamlText, ...log })).toBe(1);
    expect(log.lines.join('\n')).not.toContain(TOKEN);
    expect(log.lines.join('\n')).toContain('http://ha.local:8123');
  });

  it('does not connect when the preview file is missing or invalid', async () => {
    const connect = vi.fn();
    const missing = () => {
      throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
    };
    expect(await main({ env, connect, readText: missing, ...io() })).toBe(1);
    expect(
      await main({
        env,
        connect,
        readText: () => 'views:\n  - cards:\n      - type: custom:bober-terminal-covers\n',
        ...io(),
      }),
    ).toBe(1);
    expect(connect).not.toHaveBeenCalled();
  });

  it('saves the preview and closes the connection', async () => {
    const log = io();
    const close = vi.fn();
    const sent: unknown[] = [];
    const connect = vi.fn(() =>
      Promise.resolve({
        sendMessagePromise: (m: { type: string }) => {
          sent.push(m);
          return Promise.resolve(m.type === 'lovelace/dashboards/list' ? [] : null);
        },
        close,
      }),
    );
    expect(await main({ env, connect, readText: () => yamlText, ...log })).toBe(0);
    expect(connect).toHaveBeenCalledWith('http://ha.local:8123', TOKEN);
    expect(sent).toHaveLength(3);
    expect(close).toHaveBeenCalled();
    expect(log.lines.join('\n')).not.toContain(TOKEN);
  });
});
