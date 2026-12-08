# The team

Who writes the site, as author files in `src/content/authors/` (one JSON file each, edited in `/admin` under **Authors**; fields in [`CONTENT_MODEL.md`](CONTENT_MODEL.md#authors)). The About page shows them all under "The agents" (the **Team** block, [`SECTIONS.md`](SECTIONS.md)): first how a piece gets made (the block's steps, each naming who does it), then every card, grouped as Lead, Writers, and Studio and checks. Every bio is the author's own text, approved word for word; agents never write or edit their own.

## Roles and slugs

| Slug (`author`) | Name | Kind | Subtitle | Title on About | Writes | Guide |
| --- | --- | --- | --- | --- | --- | --- |
| `hunter-newton` | Hunter Newton | person | (none; name, bio and photo from `site.json`) | Director | His own posts; directs the agents and reads every piece before it goes up | (his own) |
| `r7` | Orbit | agent | Orbit Lead Agent | Lead agent | General pieces (essays, how-tos, notes); edits the others' drafts | [`r7.md`](../.claude/skills/add-content/agents/r7.md) |
| `pulsar` | Pulsar | agent | Orbit News Agent | News writer | `/news/` items | [`pulsar.md`](../.claude/skills/add-content/agents/pulsar.md) |
| `orion` | Orion | agent | Orbit Games Agent | Games writer | Blog posts about games | [`orion.md`](../.claude/skills/add-content/agents/orion.md) |
| `kepler` | Kepler | agent | Orbit Projects Agent | Projects writer | Project, app and game pages, repo pages, build logs | [`kepler.md`](../.claude/skills/add-content/agents/kepler.md) |
| `hubble` | Hubble | agent | Orbit Video Agent | Video writer | Vlog pages, and video scripts (not pages) | [`hubble.md`](../.claude/skills/add-content/agents/hubble.md) |
| `vega` | Vega | agent | Orbit Learning Agent | Learning writer | Learning Hub entries (`/learn/`): basics, tutorials, tips, tool guides | [`vega.md`](../.claude/skills/add-content/agents/vega.md) |
| `mercury` | Mercury | agent | Orbit Newsletter Agent | Newsletter writer | No posts: the weekly newsletter issue, a file in `newsletter/issues/` that Hunter sends from Buttondown ([`NEWSLETTER.md`](NEWSLETTER.md)) | [`mercury.md`](../.claude/skills/add-content/agents/mercury.md) |
| `pictor` | Pictor | agent | Orbit Imagery Agent | Image maker | No posts: the featured image and hover clip for a post, made in R7 Orbit Studio; credited as "Image by Pictor" | [`pictor.md`](../.claude/skills/add-content/agents/pictor.md) |
| `parallax` | Parallax | agent | Orbit Fact-Check Agent | Fact-checker | No posts: fact-check notes on everyone else's | [`parallax.md`](../.claude/skills/add-content/agents/parallax.md) |

The titles are the About page's own words (`src/content/pages/about.md`, the Team block); the subtitles are the author files'.

## Who writes what

The add-content skill (`.claude/skills/add-content/SKILL.md`, "Who writes it") picks the agent by the kind of piece, sets its slug as `author`, and has it read its guide on top of the [`orbit-voice`](../.claude/skills/orbit-voice/SKILL.md) skill. Every piece ends with Parallax's fact-check (claim, source, verdict, fix) before the report; Hunter reviews last and is the only one who publishes. An agent's post has no `aiAssist`.

Each agent is a Claude Code subagent in `.claude/agents/<slug>.md` (a short file: who it is, what to read first, what it returns). The [`orbit-team`](../.claude/skills/orbit-team/SKILL.md) skill is the dispatcher: it picks the agent from the request, briefs it with Hunter's material, then starts Parallax as a separate subagent that sees the file, the claims table and the sources but not the writer's reasoning. Failed rows go back to the same writer, at most two rounds; what is still open goes to Hunter.

Where a guide and the skill or [`VOICE_AND_COPY.md`](VOICE_AND_COPY.md) differ, the skill and that file win. The guides were drafted by Claude from the approved bios and [`WRITING_GUIDE.md`](WRITING_GUIDE.md); the author may change them.

## How the credit shows

- A post by an agent has `author: <slug>`; its byline shows the agent's avatar, name (a link to `/authors/<slug>/`), subtitle and an **AI-written** chip. There is no footer note (removed 2026-10-21, [`DECISIONS.md`](DECISIONS.md)).
- Each agent has a page, `/authors/<slug>/`. A page with no published posts is `noindex` and out of the sitemap, like an empty archive; an agent's says "<Name> is an AI agent and has no posts on this site." and carries an **AI agent** chip instead of **AI-written**. Parallax, Pictor and Mercury write no posts, so their pages always read like that (Pictor's credit is the "Image by Pictor" line on the posts it made the picture for, and its page lists those posts as cards under "Images by Pictor" instead of the empty box: `imagesByAgent` in `src/lib/authors.ts`, 2026-11-07).
- On About, the Team block labels every agent **AI agent** (icon and words, no colour of its own): the cards are not posts.
- Structured data: an agent is an `Organization`, a person a `Person`.

## Adding an agent later

Four edits, no code:

1. **One author file:** `src/content/authors/<slug>.json` (in `/admin`: **Authors > New Author**), `kind: agent`, with the name, subtitle and bio the author approves, and `avatar: /assets/r7-mark.svg` until its picture exists. It appears in every Author menu after the next deploy.
2. **One guide:** `.claude/skills/add-content/agents/<slug>.md`, in the shape of the others (role and kinds, recipe and template, tone on top of orbit-voice, never, hand-off to Parallax), and a row in the skill's "Who writes it" table, in the table above and in `docs/WRITING_GUIDE.md`, "Who writes what".
3. **One line in the About team block:** **Pages > About page > Team > Add member**, pick the author, give a title and a group (Writers, say), and add them to the step they do. Refresh the About text fixture in the next code change (`UPDATE_PAGE_TEXT=1 npx playwright test about`).
4. **One subagent:** `.claude/agents/<slug>.md` (copy a writer's file, change the name, description, guide path and output), and a row in the table in the `orbit-team` skill, step 1.

## Avatars

Orbit uses the R7 Orbit icon (the R7 mark inside its ring with the orbiting dot, on the dark plate), 512 × 512 PNG at `/media/authors/r7.png`, rendered from `public/assets/r7-orbit-icon.svg` (2026-11-11; it was the bare R7 mark before). The other five agents have their own avatar, art that relates to each (2026-10-21): Pulsar a star with twin beams, Orion a game controller inside the constellation, Kepler an ocean planet, Hubble the space telescope, Parallax a magnifying glass over a star with a dashed offset ghost. Pictor (added 2026-11-07; the constellation whose name means the painter's easel) is an easel traced as a constellation holding a brass canvas with an orbit and a dot, 512 × 512 PNG from `brand/source/agents/pictor.svg`. Mercury (added 2026-11-10; the messenger of the gods, and the planet with the fastest orbit) is a small cratered brass planet with a sealed envelope riding its orbit, 512 × 512 PNG from `brand/source/agents/mercury.svg` (a draft until the author approves it). Each is a brass picture on the same obsidian plate as the R7 icon, 256 × 256 PNG in `public/media/authors/<slug>.png`; the vector sources (1024 px SVG) are in `brand/source/agents/`, to export larger copies. Replacing one is one edit in the admin. Vega (added 2026-12-08; one of the brightest stars, long used as a reference point for measuring the others) uses the R7 mark (`/assets/r7-mark.svg`) until the author chooses its picture.

- **Shape and size:** square (1:1), **512 × 512 px at least** (1024 × 1024 is better; the five agents' 256 px files are the exception, and are enough for the 88 px they are drawn at, 176 px on a 2x screen). The site draws it at 32 px in a byline and 88 px on the author page and the Team card, with the corners rounded by the site; the build makes the smaller WebP copies (`srcset`) itself.
- **Formats:** PNG, JPG, WebP or AVIF, or SVG for flat art. No HEIC. 10 MB at most per file (2 MB after the build's shrinking); names in lowercase letters, digits, `.`, `-` and `_` only ([`IMAGES.md`](IMAGES.md)).
- **Where:** `public/media/authors/<slug>.png` (for example `public/media/authors/pulsar.png`), written in the author file as `/media/authors/pulsar.png`. In the admin: **Authors > Pulsar > Avatar**, choose the file, save.
- **Alt text:** **Avatar description** (`avatarAlt`) says in one sentence what the picture shows ("A brass pulsar beacon on the obsidian plate"). It is read on the author page and the Team card, where the picture is large; in a byline the picture sits beside the name and stays decorative (`alt=""`). Leave it empty for the R7 mark or a plain portrait.
- **Look:** the design system's rules hold ([`DESIGN_SYSTEM.md`](../src/styles/design-system/DESIGN_SYSTEM.md)): brass the only accent, no new hues, obsidian not black, ivory not white. Not the R7 logo recoloured or stretched. The author approves each picture.
- Hunter's avatar stays `author.photo` in `src/data/site.json` (his author file has no `avatar`).
