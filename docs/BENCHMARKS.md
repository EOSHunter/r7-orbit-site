# Publishing from Relay

Start a new saved benchmark in Relay. Use the original chat for all three steps.

1. Say or type **I give Duck Season an 8.5 out of 10**. Add **because** and a short comment to include a public note. The score stays local until publication. **Show benchmark scores** lists this chat's attempts. If the project ran twice, use **Score task 2 8.5/10** with the right task number.
2. Say **Prepare benchmark Duck Season** or **Prepare benchmark task 2**. Check the opening screenshot, score, note, model, effort, prompt revision, destination and file list. Inspect the staged files for private data and confirm rights to share them. Check that the screenshot itself can be shared.
3. Type the exact **Publish benchmark** command Relay gives you in that chat. The code is single use, expires after 30 minutes and is cleared on a new review, a score change or a restart. Relay checks the staged files again before publishing. Saving a new result for the same model key and project replaces the previous score.

Use a finished first attempt. Follow-up edits in a worker chat disqualify it. A saved rating accepts 0 through 10 with up to two decimal places. Older runs lack the prompt and model details needed for publication.

The first published result automatically adds a leaderboard row and a model page with all project slots. Relay uses provider, model ID and effort to group scores, and matches the project by its numbered prompt and revision. A partial average only counts published scores.

## Add a benchmark from Relay

Brainstorm in a parent chat and ask Relay to draft a new benchmark. Review the full prompt and its short public excerpt. Say **Save benchmark** to add the next numbered brief to Relay Benchmarks. The prompt stays local.

Say **Prepare benchmark catalog**. Relay compares the saved prompts with main and shows the new project names, types, revisions, excerpts and links. Type the one-time confirmation to publish the additions. The site also stores a fingerprint of each brief so it can check a result against the exact prompt. The first result for a new project follows the normal scoring workflow. The catalog can grow beyond the number of tasks Relay runs in parallel.

The catalog only accepts additions. Keep published prompts in order. For a new version of an existing test, give it a distinct title and the next number. This keeps older results tied to the original test.

## Local installation

Use a trusted checkout with the site dependencies, Playwright Chromium and Node installed. Set `~/.relay/benchmark-publisher.json` to a JSON object with absolute paths for `node` (the Node executable) and `script` (this checkout's `scripts/benchmarks/publish.mjs`). Keep that checkout in place or update the path when moving it. Use Git and GitHub CLI with access to the site and the global Windows Wrangler install signed into the site's Cloudflare account. Credentials stay outside the config. The initial Benchmarks feature and matching prompt catalog must already be on the site's main branch for publication.

Relay calls the helper directly for review and publication. Each draft lives in `~/.relay/benchmark-releases/<id>/`. A static offline build needs `index.html` in the attempt folder or its `dist/` directory, which takes precedence. Include local dependencies and license notices. Individual files are limited to 25 MiB. The helper filters the build, opens the copy in headless Chromium and captures the opening screen. It does not run a build command or test the entire game. Review the actual gameplay before scoring.

After confirmation the helper clones main into a temporary directory, checks the prompt digest, and pushes only the result JSON and screenshot on a content branch. It waits for **Site builds** on the exact commit and checks that main is unchanged. Where permitted, it deploys the staged files to a separate Cloudflare Worker at `bench-<project>-<digest>.r7orbit.io` and verifies its entry page. It then fast-forwards main and checks the public result for that release. If the build went live but the site update failed, check the reported URL and branch before retrying. Older Worker deployments and review folders are retained.

## Local checks

Run `node --test scripts/benchmarks/publish.test.mjs` for a local Git remote with simulated GitHub and Cloudflare calls. Use `npx vitest run src/lib/benchmark-scores.vitest.ts` for scoring and `npx playwright test tests/benchmarks.spec.js` for navigation and accessibility. In Relay, run `node --test benchmark-actions.test.mjs` for chat commands and review checks.
