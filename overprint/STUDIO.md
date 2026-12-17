# Art-only blog, vlog, project and Learning Hub covers

Hunter chose the full-width, art-only treatment after the Hive Coding and R7 Orbit Showcase trial. The public site uses separate Pictor artwork for each blog, vlog, project and illustrated lesson. Original post files, body figures, video content, news images and production routes stay unchanged.

[Review projects](http://127.0.0.1:4321/cover-proofs/?kind=project) alongside their original covers with the Previous button. For a project without a gallery, check its own game files and any related build post for an unused frame. Confirm the subject and credit before importing. Check the Play button over embedded game posters.

The 7:15 AM project uses [the Poolrooms slide](http://127.0.0.1:4777/?proofs=print-project-715-am-poolrooms&mode=art) from the game’s own `poolrooms-share.jpg`. The [school-window draft](http://127.0.0.1:4777/?proofs=print-project-715-am&mode=art) stays available in Studio. The Stillwater cover uses a separate view of the slide.

## Preview

Run the Overprint dev server with `npm run dev -- --config overprint/astro.config.mjs --host 127.0.0.1 --port 4321`. The [cover review page](http://127.0.0.1:4321/cover-proofs/) switches between the new wide art, square crops and the previous covers. Filter by format, enlarge an image or follow a title to its page. Hover a wide cover or focus it with the keyboard to see the matching clip. Reduced motion keeps the still. Studio links use the [local Studio gallery](http://127.0.0.1:4777/?proofs&mode=art). The editor and old projects keep their own settings.

## Learning Hub

[Review learning covers](http://127.0.0.1:4321/cover-proofs/?kind=learn) or open the [Learning Hub](http://127.0.0.1:4321/learn/). Basics, tutorials and tool guides use illustrations. [Review all 12 tips](http://127.0.0.1:4321/cover-proofs/?kind=tip). Their hand-drawn artwork refers to the specific prompt and preserves the comparison below. Basics use mint, tutorials cream, tips blush and tool guides pale blue. The format links share those backgrounds.

For the first 13 lessons, Studio's `authored/overprint/learn-plates.mjs` checks the original scene and three render passes against its export manifest. It uses the model's silhouette, mask and detail lines to build a transparent cutout. The matching `learn-<slug>.mjs` composes it with shapes specific to the lesson in wide and square formats. Each source note identifies the original lesson and model. Import the cutout as an illustration and render `print-learn-<slug>` and `print-learn-<slug>-hover`. Keep the source object unique to that lesson.

## Refresh after rendering in Studio

Follow Studio’s `docs/OVERPRINT.md` and Pictor’s guide. The source for each new draft lives in `authored/overprint/<slug>.mjs` in Studio. Keep a named `asset` export with the original site-relative image path, a separate `landscape` export, a square composition and an accurate source note. Use a verified file from the piece and the article’s credit. The blog paired with the Showcase vlog uses its original satellite and globe illustration so the vlog can use its own real poster. Preserve Max Blade’s YouTube photo credit. Hunter confirmed permission to use those photos on Dec 17, 2026.

1. Export draft `print-<slug>` with its headline hidden and a matching `print-<slug>-hover` motion scene. Projects use `project-<slug>.mjs` and `print-project-<slug>` so the game and its build post can share a slug. The two initial pilots also have a titled master and a separate art-only hover. The Showcase vlog uses the id `print-orbit-showcase` because it shares its slug with a blog. Pin a revised proof in `selectedScenes` in the sync script to preserve the earlier draft. Duck Hunter's blog uses `print-how-duck-hunter-was-built-frostfall` from Hunter's two supplied screenshots.
2. From the site repo, run `node overprint/sync-proofs.mjs "../R7 Orbit Projects/amberline-studio"`. Optional `--partial` is for checking stills while clips render. The regular run needs the whole archive. It checks the scene hashes, distinct source digests, presence of credit and alt text, the frame-zero master against the clip poster, motion checks and every copied file hash.
3. The ignored folder `overprint/.cache/prints/` retains source notes. The public files and portable index are under `overprint/prints/`. Only commit approved entries. `covers.ts` matches these by full URL. Cards, search and the video player use the same story identity. The article and video wrappers leave the Markdown and original media intact. Only the three local review galleries require `overprint/astro.config.mjs`. The normal site build imports the same pages and includes `src/pages/overprint/find.json.ts` for search.
4. Check `node overprint/check-proofs.mjs` with the local server running. Then inspect a phone and desktop view, especially the tighter crops, small UI and pixel art. Keep public use, image approval and publishing separate.

## Other artwork

Hunter chose Editorial in [News image treatments](http://127.0.0.1:4321/news-proofs/). Keep the original image, a hairline and its credit. The [News Desk](http://127.0.0.1:4321/#news-desk) shows the first credited image in the current list and links its credit to the source. No Studio treatment is applied to news. The comparison remains a private preview.

Each file in `overprint/icons/` is an independent vector illustration. Open `pictor.svg` and `parallax.svg` to see how a tool for the job and a space motif share a single silhouette. The artwork uses paths, flat fills, ink outlines and dot patterns. Small-size rules simplify the details. The review page at `/agent-icons/` shows how they look at byline and profile sizes.

The homepage computer is a separate drawing in `Computer.astro`. The About page uses an SVG clipping path over the original portrait. The four example posters came from Hunter. Those posters are visual references for composition and printing effects. Their masthead and sample copy should stay out of finished Orbit art.
