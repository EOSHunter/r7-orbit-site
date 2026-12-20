# Learning Hub

The plan for a part of the site where people come to learn AI: basics, tutorials, tips and guides to the LLMs and tools.
Proposed on 2026-12-08 after the author's brief: "a place where people can learn, not be tested". It is a library, not a
course. There are no lessons to finish, no quizzes and no accounts.

**Status (2026-12-13)**

The hub lists every published entry by format, newest first. Keep every card visible until each format has a separate
listing readers can follow to older entries. The tool registry in `src/lib/learn.ts` includes Codex.

## Interaction review, December 2026

For future lessons, use [Vega’s exercise guidance](../.claude/skills/add-content/agents/vega.md#when-to-make-a-lesson-interactive) and [the component catalogue](ARTICLE_COMPONENTS.md). Keep practice optional. Readers can leave at any point and take their work with them.

The 25 entries that preceded the design series fall into four groups.

| Entries | What the reader can do |
| --- | --- |
| `ask-for-the-plan-first`, `give-it-a-way-to-check`, `paste-the-exact-error`, `say-what-to-do`, `show-an-example`, `start-fresh-when-off-track` | Adapt the stronger prompt to a real task. Preserve the original comparison and allow reset. |
| `astra-audio`, `astra-design`, `astra-video-bug`, `codex-project-instructions`, `codex-review-a-change`, `codex-trace-a-feature`, `claude`, `why-models-make-things-up` | Edit the example and copy it into the relevant tool. Readers supply their own context. The page makes no model request. |
| `tokens-and-context-windows`, `how-to-pick-a-model`, `what-an-ai-agent-is`, `claude-md-project-rules`, `install-claude-code-windows` | Adjust a budget, compare results, recover from a failed test, write a rules file or unpack a project. Each exercise removes a specific calculation or setup step or lets readers try a decision safely. |
| `what-an-llm-is`, `open-weight-vs-closed-models`, `chatgpt`, `gemini`, `claude-code-guide`, `claude-code-headless` | Keep the definitions, comparison and reference pages readable. The command tutorial already offers runnable examples. Tool permissions and live results depend on the reader’s environment. |

## The pitch

You arrive at `/learn/` and find something useful in under a minute: a basic explained, a tutorial to follow, or a tip to
try today. Everything is grouped by **topic** (what you want to get better at) and tagged by **tool** (the LLM or app it
uses), so the hub answers both "I want to get better at prompting" and "show me everything on Claude Code".

| | Proposal |
|---|---|
| Name | **Learning Hub**; nav label **Learn** |
| Address | `/learn/` |
| Formats (v1) | Basics · Tutorials · Tips · Tool guides · Glossary |
| Later | How I use it · Prompt library · Tip of the week in the newsletter |
| Writing | A Learning agent drafts, Parallax fact-checks, the author approves each entry before it is live |
| Trust | Every entry says when it was last checked and with which model or version; old entries say so |
| Engine | A sixth kind of post (`learn`) plus a small `glossary` collection. No new runtime dependency |

## The formats

Each format has an icon and a label, never a colour of its own (design rule 3).

| Format | What it is | Length | Example |
|---|---|---|---|
| **Basics** | A plain explainer of one idea | 3–6 min | What a context window is · Why models make things up · Open vs closed models · How to pick a model |
| **Tutorial** | Step by step, with a "What you need" box and a time estimate | 10–30 min | Set up Claude Code on Windows · Run a model on your own PC with Ollama · Build your first MCP server · Make a voiceover with ElevenLabs |
| **Tip** | One idea you can use today; the card shows the whole tip | 30 sec | Ask for the plan before the code · Paste the error, not your guess · Show the model an example of the output you want |
| **Tool guide** | One page per LLM or tool: what it is good at, how to start, its quirks, then every entry tagged with it | 5–8 min | Claude · ChatGPT · Gemini · Claude Code · Cursor · ElevenLabs |
| **Glossary** | One-line definitions with a short "in practice" note, linked from every other entry | — | Token · Context window · RAG · MCP · Agent · Fine-tuning · Open weights |

Not in v1, on purpose: "How I use it" (the author's real setups: the agent team, the news pipeline, Amberline Studio),
a library of copy-ready prompts, comparison pages ("Claude vs ChatGPT for coding"; they go stale fastest).

## Topics and tools

Topics (fixed in v1; one line each in a registry file to add more):

Getting started · Prompting · Coding with AI · Agents · Images & video · Voice & audio · Local models · Building with APIs

Tools are a registry too (`src/lib/learn.ts`, the same pattern as `src/lib/app-types.ts`). Each has an id, name and maker.
An entry's `tools` must name ids from it, so a typo fails the build. No third-party
logos: a tool is shown by its name.

## Pages

| Address | What is on it |
|---|---|
| `/learn/` | The hub. Head and lead (words from `src/content/pages/learn.md`, edited in /admin); a search box limited to the Learning Hub; **Start here** (basics picked by the author, or the newest); **Browse by topic** (8 cards); **Browse by tool** (chips to the tool guides); **Latest tips**; **New tutorials**; a glossary teaser |
| `/learn/<slug>/` | One entry, any format. Same article layout and blocks as a blog post. Above the body: format, topics, tools, read time, "Checked Dec 2026 with Claude Opus 5.5". Tutorials add "What you need" and "Takes about 20 min". Below: Sources, then "More on <topic>" |
| `/learn/<tool>/` | A tool guide: the guide itself, then everything tagged with the tool, grouped by format |
| `/learn/topics/<topic>/` | Everything on one topic, grouped by format |
| `/learn/tips/`, `/learn/tutorials/`, `/learn/basics/`, `/learn/tools/` | One format each, newest first, with real pagination links |
| `/learn/glossary/` | Every term A–Z on one page; each term is an anchor (`/learn/glossary/#context-window`) so any page can link to it |

The format and topic slugs above are reserved: an entry called `tips` fails the build.

Filters on the hub (format, topic, tool) are links first, like the archive filters, and work with JavaScript off.

## The content model

`learn` joins `POST_KINDS` in `src/lib/content-schemas.ts`, so it gets everything a post already has: the common fields
(title, summary, date, tags, cover, author, `aiAssist`, `sections` body, draft), the editor's checks on Save, the admin
collection, author credit, search, the sitemap and the fixtures under `tests/fixtures/posts/learn/`. Its own fields:

```yaml
format: tutorial            # basics | tutorial | tip | tool
topics: [coding-with-ai]    # 1–3, from the topic registry
tools: [claude-code]        # 0–4, from the tool registry
checked: 2026-12-08         # when the steps or facts were last tried or confirmed
checkedWith: "Claude Code <version>, Windows 11"   # what they were checked with (example)
level: beginner             # optional: beginner | intermediate | advanced; a hint, not a gate
needs: ["A Claude Pro or Max plan", "Node 22 or newer"]   # tutorials only: the "What you need" box
time: "20 min"              # tutorials only
tool: claude-code           # tool guides only: which tool this guide is for
sources:                    # required for basics and tool guides; shown under the body
  - { title: "Claude Code docs: Quickstart", url: "https://…" }
```

Rules the build enforces: `needs` and `time` only on a tutorial; `tool` only (and always) on a tool guide, one guide per
tool; at least one source on basics and tool guides; `checked` no later than the build date.

**Freshness.** An entry whose `checked` date is more than 180 days old shows "Checked 7 months ago. Some details may have
changed." The site already rebuilds every day (`.github/workflows/scheduled-deploy.yml`), so the note appears on time
without anyone touching the entry.

**Re-checking (author's call, 2026-12-08).** When a tool updates, or an entry's `checked` date is a few months old,
Vega re-runs the steps or re-reads the sources and updates `checked`/`checkedWith`. Named models and version-specific
details are allowed (the `checked` date covers them), but a claim the source makes about one model stays tied to that
model ("it names Claude Opus 5"), never widened to "newer models". Where a maker's own pages disagree (a knowledge
cutoff, which model a free plan gets), the entry leaves the detail out rather than pick one.

**Glossary.** A collection of its own, one small file per term in `src/content/glossary/`:
`term`, `aliases` (other spellings), `short` (one sentence, ≤ 160 characters), `body` (a short paragraph, optional),
`related` (other terms), `sources`. In the admin as "Glossary".

## Writing it

- **Who drafts.** Vega, the Orbit Learning Agent (`author: vega`; added 2026-12-08, the author's choice of name; guide in
  `.claude/skills/add-content/agents/vega.md`). Its bio was approved word for word on 2026-12-08; it uses the R7
  mark until the author picks its picture.
- **Fact-check.** Parallax checks every entry the way it checks news: every claim matches a source, every tutorial step was
  run on the version in `checkedWith`.
- **Approval.** Entries go through the editor's pull requests like every post. Nothing is live until the author approves it.
  Entries are credited to Vega, whose byline carries the **AI-written** label (no `aiAssist` field, as for every agent),
  so an entry is never presented as the author's own writing.
- **Interactive lessons.** Follow [Vega’s decision guide](../.claude/skills/add-content/agents/vega.md#when-to-make-a-lesson-interactive) for all four formats. Let readers try a decision, see its effect or leave with something usable when that helps them learn. Keep simple explanations short. See [the available blocks](ARTICLE_COMPONENTS.md) and [implementation checks](../.claude/skills/orbit-team/SKILL.md#learning-hub-exercises).
- **Voice.** `docs/VOICE_AND_COPY.md` and the `orbit-voice` skill: plain, specific, no hype words. Tutorials are written
  after the steps are run, not from memory.
- **Visuals (decided 2026-12-08: "less text heavy").** Two kinds, together:
  - **A picture per entry** for basics, tutorials and tool guides, made for that entry by Pictor in R7 Orbit Studio, with
    the orbit line and dot, approved by the author one by one. It is the entry's `featuredImage` (as on a blog post: behind
    the headline, beside the contents, on the card, "Image by Pictor", the hover clip), in `src/assets/learn/`. Its own
    picture, never reused (docs/IMAGES.md). No tool logos, brand marks or screenshots of other companies' marketing.
    **Updated Dec 17, 2026.** Tips also accept credited illustrations. The first 12 use purpose-drawn cutouts in Studio. Their prompt comparisons remain intact. See `overprint/STUDIO.md` for the artwork index and formats.
    Files: the still at `src/assets/learn/<slug>-studio.jpg` (1920×1080), the hover clip at
    `public/media/motion/learn/<slug>/hover.mp4` with its `hover.webm`. The first 13 were approved on 2026-12-08: one
    shared camera (front left), lamp light and floor ring whose dots carry the entry's meaning, defined in the studio's
    `authored/learn-hub/family.py` (studio branch `content/learn-images`). Overprint keeps each of these objects and reworks the composition in ink and paper.
  - **Drawn visuals in the body**, from the design system, no picture files: `PromptCompare` (every tip), `Flow` (steps
    or a loop), `TokenStrip`, `ContextMeter`, `CompareCards` (docs/ARTICLE_COMPONENTS.md; markup in
    `src/lib/learn-visuals.ts`). One or two an entry, replacing the prose they draw. Entries are `.mdx` for this, and the
    admin offers the same blocks.

## How it connects to the rest of the site

- **Nav:** "Learn" in `src/data/site.json`, between News and About, added at launch (2026-12-08).
- **Search:** `pagefind.yml` gains `learn/*/index.html`; the result label is the format ("Tip", "Tutorial").
- **Feeds:** `/learn/rss.xml` for the hub. Basics, tutorials and tool guides also go in the main feed and `/latest/`;
  tips do not (they would flood both). *(Open question 4.)*
- **Tags:** entries keep the site's `tags` field, so `/tags/<tag>/` shows them next to posts. The first batch has no
  tags; they are added in phase 2, when learn joins `/tags/` (author's call, 2026-12-08).
- **Links between entries** (a term in one entry linking to its own entry): added once the author approves the whole
  first batch, so no link points at a draft (author's call, 2026-12-08).
- **Later:** news posts link a term's first mention to the glossary; the newsletter gets a "Tip of the week".

## Phases

Each phase is its own pull request, through the "Site builds" check.

1. **The frame.** Schema, registries, admin collection, entry page, the hub with its empty state, fixtures and tests.
   The hub is `noindex` and out of the nav while it is empty (as `/apps/` is). Done when a fixture entry of each format
   renders at 320–1480 px with no console errors and passes axe.
2. **The rest of the pages.** Topic, format and tool pages; the glossary collection and page; search, sitemap and feeds.
3. **Starter content**, drafted, fact-checked and sent to the author for approval:
   6 basics, 3 tutorials (all Claude Code: install on Windows, CLAUDE.md, `claude -p`), 6 tips, 4 tool guides (Claude,
   ChatGPT, Gemini, Claude Code). The author chose this first set of about 18 on 2026-12-08, before the hub goes live;
   more tips and the glossary terms follow. A local-models tutorial waits until it can be run here.
4. **Launch.** Nav link, hub out of `noindex`, a news-style announcement post if the author wants one. The first 19
   entries came out of draft and the nav link was added on 2026-12-08 (the author: "Turn off the drafts and add the Learn nav link"), before
   phase 2: until it lands, entries are reached from the hub and the nav, not from the sitemap, feeds, tags or search.

## Decided (2026-12-08, the author: "Yes, start phase 1" on the recommended answers)

1. **Name and nav.** "Learning Hub" for the page, "Learn" in the nav, `/learn/` for the address.
2. **The agent.** A new Learning agent writes the entries: Vega (chosen 2026-12-08). Its picture is still the author's to choose.
3. **Starting tools.** The phase 3 tool guides: Claude, ChatGPT, Gemini, Claude Code.
4. **Feeds.** Basics, tutorials and tool guides join the main feed and `/latest/` in phase 2; tips stay in the hub.
5. **Level.** The optional beginner / intermediate / advanced hint stays. It describes, it never gates.

## What phase 1 built

| Piece | Where |
|---|---|
| Formats, topics, tools, levels, reserved slugs, the stale rule and the hub's grouping | `src/lib/learn.ts` (unit tests: `src/lib/learn.vitest.ts`) |
| The `learn` schema (rules across fields as above) | `src/lib/content-schemas.ts`; collection in `src/content.config.ts`; entries go in `src/content/learn/` |
| Build errors for a reserved slug and a second guide to one tool | `getLearn()` in `src/lib/content-queries.ts` |
| The entry page | `src/pages/learn/[slug].astro` → `ArticlePage.astro` (format eyebrow, facts, stale note, "What you need", sources, "Keep learning" by topic); JSON-LD `TechArticle` |
| The hub | `src/pages/learn/index.astro` + `LearnHub.astro` (a group per format, a row of links to the groups, the empty state); words in `src/content/pages/learn.md` (Pages > Learning Hub page) |
| The card | `LearnCard.astro` (`kind: 'learn'` in `src/lib/cards.ts`): format icon and label, the tools, a tutorial's time; a picture only with a cover |
| Icons | `learn`, `basics`, `tutorial`, `tip`, `tool` in `IconSprite.astro` |
| The editor | "Learning Hub" collection in `src/admin/config.ts` (selects read the registries) and its preview (`src/admin/post-preview.ts`) |
| Tests | fixtures `tests/fixtures/posts/learn/` (one per format), drawn at `/styleguide/learn/` and `/styleguide/learn/<slug>/` and `/styleguide/posts/learn/`; `tests/learn.spec.js`; `learn` in `tests/routes.js` and `tests/post-sections.spec.js` |

Not yet, on purpose: `learn` is not in `getAllPosts()`, so entries are not in `/latest/`, the feeds, the sitemap, tags or search
(`pagefind.yml`) until phase 2 adds them with tips left out of the feeds. The format, topic, tool and glossary pages are phase 2.
