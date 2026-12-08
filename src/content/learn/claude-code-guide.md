---
title: A guide to *Claude Code*, Anthropic's coding agent
date: 2026-12-08
summary: How Claude Code reads, edits and tests a codebase in steps, how to install it and start, and the controls that keep you in charge of its changes.
format: tool
tool: claude-code
tools:
  - claude-code
topics:
  - coding-with-ai
  - agents
level: intermediate
checked: 2026-12-08
checkedWith: Claude Code docs (code.claude.com), December 2026
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
sources:
  - title: "Claude Code docs: Overview"
    url: https://code.claude.com/docs/en/overview
  - title: "Claude Code docs: Quickstart"
    url: https://code.claude.com/docs/en/quickstart
  - title: "Claude Code docs: How Claude Code works"
    url: https://code.claude.com/docs/en/how-claude-code-works
  - title: "Claude Code docs: Best practices for Claude Code"
    url: https://code.claude.com/docs/en/best-practices
  - title: "Claude Code docs: Checkpointing"
    url: https://code.claude.com/docs/en/checkpointing
  - title: "Claude Code docs: Permission modes"
    url: https://code.claude.com/docs/en/permission-modes
  - title: "Anthropic: Claude plans and pricing"
    url: https://claude.com/pricing
---

Claude Code is Anthropic's agentic coding tool. Its docs describe it as a tool that reads your codebase, edits files, runs commands and works with your development tools, and it runs in four places: the terminal, editor extensions for VS Code and JetBrains IDEs, a desktop app, and the web at claude.ai/code. I wrote this guide from the Claude Code docs, read on Dec 8, 2026. I haven't run it for this guide, so where a detail matters I say what the docs say.

## What makes it an agent

An agent is a model that works in steps and uses tools to act, not only to answer. The docs call Claude Code's version the agentic loop: given a task, it gathers context, takes action and checks the result, then goes round again until the task is done. For "fix the failing tests", the docs' example is to run the tests, read the errors, find and read the source files, edit them, and run the tests again.

The tools fall into five groups, according to the docs:

| Tool group | What Claude can do with it |
| --- | --- |
| File operations | Read files, edit code, create, rename and reorganize files |
| Search | Find files by name pattern, search their contents, explore a codebase |
| Execution | Run shell commands, start servers, run tests, use git |
| Web | Search the web, fetch documentation, look up error messages |
| Code intelligence | See type errors after edits, jump to definitions, find references (needs a plugin) |

Started in a folder, it can reach the files in that folder and below, any command you could run in your terminal, and your git state. You are part of the loop too: the docs say you can interrupt at any point and steer it somewhere else.

## What it is good at

The overview lists the jobs:

- The chores: writing tests for untested code, fixing lint errors across a project, resolving merge conflicts, updating dependencies, writing release notes.
- Features and bugs described in plain language. For a bug, you paste the error or describe the symptom, and it traces the cause through the code.
- Git work: staging changes, writing commit messages, creating branches and opening pull requests.
- Connecting outside tools through MCP (the Model Context Protocol, an open standard for linking AI tools to data sources), such as design docs in Google Drive or tickets in Jira.
- Scripts and pipelines: `claude -p "..."` runs one request and exits, so you can pipe logs into it or run it in CI.

## Where it needs you

Claude decides for itself when a task is finished. The best-practices page says it stops when the work looks done, and if it has nothing to run that says whether the work is done, you end up as the test suite. The fix the docs give is a check that comes back pass or fail, such as a test file, a build, a linter or a script, and a request for evidence: the command it ran and its output, not only "all tests pass".

Long sessions have a limit too. Everything in the session shares its context window (the amount of text the model can hold at once). When that fills, Claude Code compacts the conversation into a summary, and the docs warn that detailed instructions from early on can be lost. Rules you want kept belong in `CLAUDE.md`, a file in your project that it reads at the start of every session.

> [!WARNING]
> The undo has limits. The docs say checkpoints restore files Claude edited with its own file tools, but not a file that only a shell command changed, and nothing outside your machine (databases, APIs, deployments). Keep using git.

## How to start

The quickstart asks for a terminal, a code project, and either a paid Claude plan (Pro, Max, Ultra, Team or Enterprise), a Claude Console account, or access through a supported cloud provider.

1. Install it. On macOS, Linux or WSL, the docs give:

   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

   In Windows PowerShell:

   ```powershell
   irm https://claude.ai/install.ps1 | iex
   ```

2. Open a new terminal and run `claude --version`. The docs say it prints a version number followed by `(Claude Code)`.
3. Go to your project and start a session. On first use it asks you to log in in your browser.

   ```bash
   cd your-project
   claude
   ```

4. Ask about the code before changing it. The quickstart's first suggestion is `what does this project do?`, then a small change such as `add a hello world function to the main file`.

If you'd rather not use a terminal, the desktop app includes Claude Code under its **Code** tab, with no separate install (the docs say it needs a paid plan), and the web version at claude.ai/code needs no local setup at all.

> [!TIP]
> Name the file, the symptom and what "fixed" looks like. The docs' own example swaps "fix the login bug" for a prompt that says where to look, asks for a failing test that reproduces the bug, and only then asks for the fix.

## Its quirks

- **Permission modes.** `Shift+Tab` cycles through them. The docs list **Manual** (asks before edits and shell commands), **Accept edits** (edits files and runs common file commands without asking), **Plan** (explores and proposes a plan without editing your source files) and **Auto** (a background classifier blocks risky actions instead of asking). From version 2.1.283, Auto is the starting mode for terminal and VS Code sessions.
- **One mode is for sandboxes only.** The docs say to use `bypassPermissions` only in isolated environments, such as containers or virtual machines without internet access, because it offers no protection against prompt injection (instructions hidden in files or web pages that try to steer Claude) or unintended actions.
- **Stopping and rewinding.** `Esc` stops Claude mid-action and keeps the work so far. `Esc` twice on an empty prompt, or `/rewind`, rolls the code, the conversation or both back to an earlier prompt.
- **Starting over beats a third correction.** The best-practices page suggests `/clear` between unrelated tasks, and after two failed corrections, `/clear` and one better prompt.
- **Each session starts fresh.** A new session doesn't carry the previous conversation; what carries over is your `CLAUDE.md` and the auto memory Claude saves as it works. `claude -c` continues the most recent conversation in the folder, and `/init` writes a starter `CLAUDE.md` for the project.
- **Updates depend on how you installed.** The native installer updates itself in the background; Homebrew and WinGet installs don't, so you upgrade those yourself.

## Plans and limits

Which plans include Claude Code, and how much use they allow, changes over time, so this guide doesn't list them. See [Anthropic's Claude plans page](https://claude.com/pricing).
