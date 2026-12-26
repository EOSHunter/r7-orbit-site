// Build the separate guides root and portable review copy. The overview is a regular site route.
import { fileURLToPath } from 'node:url';
import orbit from './astro.config.mjs';
const component = (name) => fileURLToPath(new URL('./overprint/relay/' + name + '.astro', import.meta.url));
export default {
  ...orbit,
  vite: { ...orbit.vite, define: { ...orbit.vite?.define, 'import.meta.env.RELAY_PAGES': 'true' } },
  outDir: './.cache/relay-compiled/',
  integrations: [
    ...orbit.integrations,
    {
      name: 'relay-drafts',
      hooks: {
        'astro:config:setup': ({ injectRoute }) => {
          injectRoute({ pattern: '/relay-hub/[...topic]', entrypoint: component('Manual') });
        },
      },
    },
  ],
};
