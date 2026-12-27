# Relay on R7 Orbit

The normal site build renders the overview at https://r7orbit.io/relay/ and the owner dashboard at /admin/relay/. The shared navigation comes from src/data/site.json. Benchmarks still works at /benchmarks/. Kepler wrote landing.json and R7 wrote guides.json. The guide search runs locally without an assistant.

## Updating the guides

The guide project is a static Cloudflare Pages upload for https://relay.r7orbit.io/. After changing the guides, shared navigation, or frame, build the following from the same site revision.

    node node_modules/astro/bin/astro.mjs build --config astro.relay.config.mjs
    node scripts/relay-preview.mjs
    node scripts/relay-guides.mjs

The first command adds guide routes to an isolated build in .cache/relay-compiled. The second makes a portable review in .cache/relay-output/local plus unindexed copies for link testing. These previews disable signups regardless of the production switch. The third checks every route, navigation entry, guide search target, screenshot and internal link before packaging only the public guides. The final output line gives the new upload folder.

For an approved release, use Wrangler Pages from a directory outside the site tree without a functions directory. Supply the absolute path to that final folder, the project r7-relay-guides and branch main. Never upload the review copies or the full site build to the guides project. Check the custom domain afterward.

## Media and interaction

R7.astro displays the original Relay head geometry projected from web/avatar.js into r7-head.json. The head and eyes respond to motion preferences. The five call clips and the 4:03 tour use Hunter's cleaned edit. The 33-second film has separate narration. All seven videos have WebVTT captions. The guides use screenshots captured in a test profile. Add new topics in guides.json, Manual.astro and screens.json.

## Relay launch email

Cloudflare D1 holds the Relay list. The weekly Buttondown newsletter is separate. Resend receives each email address when it sends a confirmation or launch message. There is no contact sync, mailing list import or need for a full-access key.

### Production settings

1. Verify `mail.r7orbit.io` in [Resend with Cloudflare](https://resend.com/docs/guides/dns/cloudflare). Add only the sending records for this subdomain. Keep incoming mail, Meridian and Buttondown unchanged. Leave link tracking off so confirmation links retain their private fragment.
2. In the production environment for Cloudflare Pages project `r7-orbit-site`, keep `WAITLIST_DB` bound to `r7-waitlist` and keep `TURNSTILE_SECRET_KEY`. Apply `migrations/0008_relay_mail.sql` and then `migrations/0009_relay_delivery.sql` once to that D1 database. Use its actual UUID from Wrangler for remote operations. The example in `scripts/wrangler.waitlist.toml` is for local testing.
3. Use a Resend [sending-only key](https://resend.com/docs/dashboard/api-keys/permissions) restricted to `mail.r7orbit.io`. Store it as the encrypted production Pages secret `RELAY_RESEND_API_KEY`. Set `RELAY_FROM_EMAIL` to `relay@mail.r7orbit.io`. Keep the key out of GitHub, browser code and preview builds.
4. Set the same randomly generated 32-byte hex value for `RELAY_RESUME_TOKEN` in production Pages and the site's GitHub Actions secrets. This token lets the scheduled job continue an approved launch. It cannot start a campaign, choose recipients, edit a message or read the list. Rotate it in both places together.
5. The production switch is `src/data/relay-launch.json`. Set enabled to false and redeploy to pause collection. Deploy the site and Pages Functions together. Check signup and removal with simulated delivery or a separately approved test address. Never use the production launch button for a test.

### Owner workflow

Sign in with GitHub at `/admin/` and choose Relay signups. The owner page at `/admin/relay/` shows confirmed addresses. Search the list or export a private CSV. Write the subject and plain-text message with full HTTPS links. Saving a draft does not require a mail connection.

Review the text and recipient count. If someone joins or leaves before you send, review again. Sending closes signups and queues one message per confirmed address. Resend receives individual messages in [batches](https://resend.com/docs/api-reference/emails/send-batch-emails) of up to 100. Each one has its own unsubscribe link and one-click unsubscribe headers. Removing a registration also removes its pending delivery.

After deployment, `.github/workflows/relay-delivery.yml` checks for remaining messages four times daily on main. You can also resume a paused delivery from the dashboard. For a rejected batch, check the sender and key before resuming. If the response was ambiguous, further sends stay locked. Check Resend and the D1 receipts before intervening. Acceptance by Resend does not guarantee inbox delivery.

### Limits and privacy

The public form checks origin, Turnstile and a honeypot. Only a digest of the random confirmation token is stored. Opening a link alone cannot confirm a signup. The person must confirm within 24 hours. The local cap is 1,000 confirmed or pending addresses. Expired reservations are cleared during signup.

Relay budgets confirmations and launch messages against 100 emails per UTC day and 3,000 per month. Meridian and other activity on this Resend team share that allowance. Resend can limit delivery earlier. The job waits for room and continues later. No plan change is automatic. See [Resend quotas](https://resend.com/docs/knowledge-base/account-quotas-and-limits).

Run the focused tests with `node node_modules/vitest/vitest.mjs run src/lib/relay-admin.vitest.ts src/admin/decap-patch.vitest.ts src/admin/exclusions.vitest.ts src/lib/waitlist-api.vitest.ts`. They use in-memory SQLite and simulated network responses.
