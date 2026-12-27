import site from '../../src/data/site.json';
import launch from '../../src/data/relay-launch.json';
import { relayAdmin } from '../../src/lib/relay-mail';
import type { RelayEnv } from '../../src/lib/relay-signups';

export const onRequest = (context: { request: Request; env: RelayEnv }) =>
  relayAdmin({
    ...context,
    siteUrl: site.url,
    enabled: launch.enabled && !!site.waitlist.turnstileSiteKey.trim(),
  });
