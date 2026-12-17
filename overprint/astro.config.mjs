// Local galleries are intentionally absent from the public build.
import { defineConfig } from 'astro/config';
import base from '../astro.config.mjs';

export default defineConfig({
  ...base,
  vite: {
    ...base.vite,
    server: { watch: { ignored: ['**/.claude/**', '**/worktrees/**', '**/dist/**'] } },
  },
  integrations: [
    ...base.integrations,
    {
      name: 'local-review-galleries',
      hooks: {
        'astro:config:setup'({ command, injectRoute }) {
          if (command !== 'dev') throw new Error('Run the standard build for production.');
          injectRoute({ pattern: '/cover-proofs/', entrypoint: './overprint/Covers.astro' });
          injectRoute({ pattern: '/news-proofs/', entrypoint: './overprint/NewsProofs.astro' });
          injectRoute({ pattern: '/agent-icons/', entrypoint: './overprint/Icons.astro' });
        },
      },
    },
  ],
});
