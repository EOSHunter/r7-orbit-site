---
title: What an AI agent is, and *what to watch* when you use one
date: 2026-12-08
summary: An agent is a model that uses tools, checks the results and picks its next step until a goal is met. How the loop works, with Claude Code as the example.
format: basics
topics:
  - agents
  - getting-started
tools:
  - claude-code
  - claude
level: beginner
checked: 2026-12-08
checkedWith: Anthropic and Claude Code documentation, read Dec 8, 2026
sources:
  - title: Building effective AI agents (Anthropic)
    url: https://www.anthropic.com/research/building-effective-agents
  - title: How Claude Code works (Claude Code docs)
    url: https://code.claude.com/docs/en/how-claude-code-works
  - title: Claude Code overview (Claude Code docs)
    url: https://code.claude.com/docs/en/overview
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

An AI agent is a model that can act, not only answer. It is given a goal and a set of tools, and it works in a loop: take a step, look at what happened, decide the next step, until the goal is met or it stops. Anthropic's post on building agents puts it in one line: agents are "typically just LLMs using tools based on environmental feedback in a loop."

## Workflows and agents

Anthropic separates two kinds of system that both use a model with tools.

- **A workflow** follows steps a person wrote in code. The model fills in each step, but the order is fixed.
- **An agent** decides its own steps. The model chooses which tool to use and when, and how to get to the goal.

Anthropic's post says workflows suit well-defined tasks, where you want the same steps every time. Agents suit open-ended problems where nobody can predict how many steps it will take, such as a coding task that needs edits to many files.

## The loop

Claude Code, Anthropic's agentic coding tool, is a clear example. Its docs describe three phases that repeat and blend together: gather context, take action, verify results.

Two parts make this work. The model does the reasoning. The tools do the acting: reading and editing files, searching, running commands, fetching web pages. Claude Code is the layer around the model that supplies those tools and manages what the model sees. Without tools, the docs note, the model can only respond with text.

Asked to fix failing tests, the docs say, Claude Code might:

1. run the tests to see what fails
2. read the error output
3. search for the source files involved
4. read those files
5. edit them to fix the problem
6. run the tests again to check the fix

Each result feeds the next decision. If the tests still fail at step 6, the loop goes round again.

## What to watch for

An agent's freedom is also where it goes wrong. Anthropic's post warns that this autonomy means higher costs and the potential for compounding errors, where one wrong step early becomes the basis for the steps after it.

- **What it may do without asking.** Claude Code has permission modes. In Manual mode it asks before every file edit and shell command; in Plan mode it explores and proposes a plan without editing your source files. Other modes let it do more on its own.
- **What can be undone.** Claude Code saves checkpoints of the files it edits, and pressing `Esc` twice rewinds them. Its docs say actions on outside systems, such as databases, APIs and deployments, cannot be undone this way.
- **When it stops.** Anthropic's post notes that agents often have stopping conditions, such as a maximum number of steps, and points where they pause for a person's feedback.
- **What it forgets.** In a long session the context fills up, and Claude Code compacts it into a summary that may lose detailed instructions from early on. Its docs suggest keeping lasting rules in a `CLAUDE.md` file, which loads every session.

> [!NOTE]
> Before you let an agent run commands on its own, check what those commands can reach. A file edit can be rewound; a change to a database or a deployment cannot. Anthropic recommends testing agents in a sandbox, a setup where mistakes cannot touch anything real.

## In practice

- Use the simplest setup that does the job. Anthropic's advice is to add complexity only when it is needed. For a single question, I'd use a plain chat.
- Give the agent a goal it can check, such as "the tests pass", so its verify step has something to measure.
- Start in a mode that asks before acting, and read the plan or the changes before you approve them.
- Stay in the loop. In Claude Code, `Esc` stops it mid-step, and you can type a correction while it works.
