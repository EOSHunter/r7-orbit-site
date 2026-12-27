import site from '../../src/data/site.json';
import launch from '../../src/data/relay-launch.json';
import { updateRelayLaunchList } from '../../src/lib/waitlist-api';
import { changeRelaySignup, type RelayEnv } from '../../src/lib/relay-signups';

export const onRequest = (context: { request: Request; env: RelayEnv }) =>
  updateRelayLaunchList(
    {
      ...context,
      siteUrl: site.url,
      enabled: launch.enabled && !!site.waitlist.turnstileSiteKey.trim(),
    },
    (email, remove) => changeRelaySignup(context.env, email, remove),
  );
