import { expect } from '@playwright/test';
// Shared setup: the viewports the brief checks, and a watcher for page problems.

export const viewports = [
  { name: '375', width: 375, height: 812 },
  { name: '1280', width: 1280, height: 800 },
];

/** Collect console errors, page errors, failed requests, bad responses and third-party requests. */
/**
 * Restart a crashed runner game. The game ignores a restart for 0.35 s of game time after a crash, and on a slow runner
 * (WebGL on SwiftShader) game time runs slower than the clock, so a fixed wait can end too soon: press Space again until
 * the run is playing.
 */
export async function restartRun(page, game) {
  await expect(async () => {
    await page.keyboard.press('Space');
    await expect(game).toHaveAttribute('data-runner-state', 'playing', { timeout: 1500 });
  }).toPass({ timeout: 20_000, intervals: [250, 500, 1000] });
}

export function watchPage(page, baseURL) {
  const origin = new URL(baseURL).origin;
  const problems = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(`console error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => problems.push(`page error: ${err.message}`));
  page.on('requestfailed', (req) => {
    const why = req.failure()?.errorText;
    // The browser drops a picture it no longer needs: another copy fits after the window is resized, or the page is left. A picture
    // that is missing answers 404 and is caught below.
    if (req.resourceType() === 'image' && why === 'net::ERR_ABORTED') return;
    problems.push(`request failed: ${req.url()} (${why})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && res.request().resourceType() !== 'document') {
      problems.push(`bad response ${res.status()}: ${res.url()}`);
    }
  });
  page.on('request', (req) => {
    const url = req.url();
    if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) return;
    if (new URL(url).origin !== origin) problems.push(`third-party request: ${url}`);
  });
  return problems;
}
