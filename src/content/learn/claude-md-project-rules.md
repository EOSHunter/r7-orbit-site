---
title: Give Claude Code your project's rules with *CLAUDE.md*
seoTitle: Project rules for Claude Code with CLAUDE.md
date: 2026-12-08
summary: Write a CLAUDE.md so Claude Code knows your commands and house rules in every session, and learn where the file goes and how it is read.
format: tutorial
topics:
  - coding-with-ai
  - agents
tools:
  - claude-code
checked: 2026-12-08
checkedWith: 2.1.287 (Claude Code) on Windows 11
level: beginner
time: 15 min
needs:
  - Claude Code, installed and signed in
  - A project folder (the tiny-notes example from the install tutorial works)
  - A text editor
sources:
  - title: Claude Code docs, How Claude remembers your project
    url: https://code.claude.com/docs/en/memory
  - title: Claude Code docs, Overview
    url: https://code.claude.com/docs/en/overview
  - title: Claude Code docs, Advanced setup (Windows paths)
    url: https://code.claude.com/docs/en/setup
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

CLAUDE.md is a plain Markdown file of instructions that Claude Code reads at the start of every session. By the end of this you will have one in a project, know the other places it can live, and have checked that Claude read it. I wrote the file by hand and checked it with a one-shot command on Windows 11 with Claude Code 2.1.287; the `/init` and `/memory` steps happen inside a session, which I did not open for this page.

## What belongs in it

Each session starts with a fresh context window (the text a model can see at once), so anything you told Claude last time is gone. Anthropic's docs describe CLAUDE.md as the place for what you would otherwise explain again. Add to it when Claude makes the same mistake twice, when a code review catches something Claude should have known, or when you type the same correction you typed last session.

Keep it to facts that matter in every session: build and test commands, coding conventions, where things live, "always do X" rules. A long procedure or a rule for one corner of the code belongs elsewhere: the docs point to skills (instructions Claude loads only when it needs them) and to path-scoped rules, covered below.

Claude treats the file as context, not as settings it must obey. The docs say its content arrives as a user message after the system prompt, and that Claude tries to follow it with no guarantee of strict compliance. If something must happen every time, such as a check before each commit, the docs suggest a hook (a shell command Claude Code runs at a fixed point) instead.

## 1. Write a CLAUDE.md by hand

1. Open your project folder. The file goes at the top, as `CLAUDE.md`, or inside a `.claude` folder as `.claude/CLAUDE.md`. Either works.
2. Write short rules, grouped under headings, each one concrete enough to check. This is the file I used for a three-file Node.js project:

```markdown
# tiny-notes

- Run the script with `node list.js`. There is no build step and no test suite.
- Plain Node.js, no npm packages. Do not add dependencies.
- Use 2-space indentation and single quotes in JavaScript.
- Keep README.md up to date when the script's behaviour changes.
```

3. Save it, and commit it if the project uses git: the project file is meant to be shared with everyone who works on the code.

The docs give three tests for a good line. It should be verifiable ("Use 2-space indentation", not "Format code properly"). The file should stay under 200 lines, because longer files use more context and Claude follows them less reliably. And no two lines should contradict each other, or Claude may pick one of them arbitrarily.

## 2. Or let /init write a first draft

Inside a Claude Code session, type `/init`. The docs say Claude reads your codebase and writes a starting CLAUDE.md with the build commands, test instructions and conventions it finds. If a CLAUDE.md already exists, `/init` suggests improvements instead of overwriting it. Read the draft, cut what is wrong, and add what Claude could not work out from the code.

> [!NOTE]
> Not run here: `/init` runs inside an interactive session, and I checked this page with one-shot commands only. This step comes from the docs.

## 3. Check that Claude read it

Ask Claude what rules it was given, without letting it open files, so the answer can only come from what was loaded. I ran this in the project folder:

```powershell
claude -p "Without opening any files, list the project rules you were given for this folder, in at most four short bullets." --max-turns 1
```

I added `--output-format json` to read the reply's details as well; the answer itself was:

```text
- Run it with `node list.js`. There's no build step and no test suite.
- Use plain Node.js and don't add any npm packages or other dependencies.
- In JavaScript, use 2-space indentation and single quotes.
- Update README.md whenever the script's behaviour changes.
```

All four rules came back. In a later one-shot run that asked for a code change, Claude also updated `README.md` and gave the fourth rule as its reason.

Inside a session, `/memory` lists the CLAUDE.md files for your user and project and opens any of them in your editor. I did not run it for this page.

## Where CLAUDE.md files can live

The docs list four places, from the broadest to the most specific:

| Scope | Location on Windows | Use it for |
| --- | --- | --- |
| Managed policy | `C:\Program Files\ClaudeCode\CLAUDE.md` | Rules an organization's IT team sets for everyone |
| User | `~/.claude/CLAUDE.md`, which on Windows is `%USERPROFILE%\.claude\CLAUDE.md` | Your own preferences, in every project |
| Project | `CLAUDE.md` or `.claude/CLAUDE.md` in the project | The team's rules, shared through git |
| Local | `CLAUDE.local.md` in the project | Your own notes for one project; add it to `.gitignore` |

If your repository already has an `AGENTS.md` for other coding tools and no CLAUDE.md, Claude Code reads the `AGENTS.md` instead (from version 2.1.277, the docs say).

## How Claude Code reads them

- **Up the folder tree, at launch.** Claude Code loads `CLAUDE.md` and `CLAUDE.local.md` from the folder you start it in and from every folder above it. Started in `foo\bar`, it loads `foo\bar\CLAUDE.md` and `foo\CLAUDE.md`.
- **All of them, in order.** The files are joined together, not swapped for each other. They run from the top of the drive down to your folder, so the closest file is read last, and `CLAUDE.local.md` comes after `CLAUDE.md` in the same folder.
- **Subfolders when needed.** A CLAUDE.md in a folder below where you started loads once Claude reads, writes or edits a file in that folder.
- **Imports.** A line such as `See @README.md for an overview` pulls that file in. Paths are relative to the CLAUDE.md that imports them, and imports can go four levels deep. Imported text still counts against the context, so splitting a file this way tidies it without shortening it.
- **Notes to people.** An HTML comment on its own lines (`<!-- like this -->`) is removed before Claude sees the file, so you can leave notes for other maintainers. A comment inside a code block stays.
- **After `/compact`.** When you run `/compact` to shrink a long session, Claude re-reads the project-root CLAUDE.md from disk.

## If something goes wrong

- **Claude ignores a rule.** Make it more specific, look for a second file that says the opposite, and check the file is in one of the places above. The docs' check is `/context all`: look for the file under **Memory files**. `/memory` opens the files for editing. I did not run either for this page.
- **A subfolder's CLAUDE.md seems missing.** It loads only when Claude touches a file in that folder. When it loads, the terminal shows a `Loaded` line with its path.
- **A startup warning about length.** The docs warn when a file is over the recommended size, and Claude Code skips a file over 4 MiB. Move rules that apply to one part of the code into `.claude/rules/`: Markdown files there can carry a `paths` field so they load only for matching files.
- **A dialog asks about external imports.** An import in a project file that points outside the project shows an approval dialog the first time. If you decline, those imports stay off.
- **Your `AGENTS.md` is ignored.** A CLAUDE.md in your folder or any folder above it (other than your user one) takes its place by default.

## What next

- [Run Claude Code one-shot with claude -p](/learn/claude-code-headless/): the check in step 3 is a one-shot run; that tutorial covers piping, JSON output and limiting tools.
- [Install Claude Code on Windows and make a first change](/learn/install-claude-code-windows/) builds the tiny-notes project used here.
- Each time you correct Claude in a session, ask whether the correction belongs in CLAUDE.md, and add it if so.
