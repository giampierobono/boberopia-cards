import { defineConfig } from 'vitest/config';

// Only for `npm run census`; the normal suite (vitest.config.ts) never picks this up.
export default defineConfig({
  define: { __VERSION__: JSON.stringify('census') },
  test: {
    environment: 'happy-dom',
    include: ['tools/census-run.ts'],
    server: { deps: { inline: [/bober-core/] } },
  },
});
