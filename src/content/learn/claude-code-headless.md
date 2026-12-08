---
title: Run Claude Code *one-shot* with claude -p
date: 2026-12-08
summary: Run Claude Code as a single command with claude -p, pipe a file into it, read its answer as JSON, and choose which tools it may use without asking.
format: tutorial
topics:
  - coding-with-ai
  - agents
tools:
  - claude-code
checked: 2026-12-08
checkedWith: 2.1.287 (Claude Code) on Windows 11
level: intermediate
time: 15 min
needs:
  - Claude Code, installed and signed in
  - A small test folder of your own with a few files in it
  - PowerShell or another terminal
sources:
  - title: Claude Code docs, Run Claude Code programmatically
    url: https://code.claude.com/docs/en/headless
  - title: Claude Code docs, CLI reference
    url: https://code.claude.com/docs/en/cli-reference
  - title: Claude Code docs, Quickstart (essential commands)
    url: https://code.claude.com/docs/en/quickstart
  - title: Claude Code docs, Permission modes
    url: https://code.claude.com/docs/en/permission-modes
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

`claude -p` runs Claude Code for one request, prints the answer and exits, with no session to sit in. The docs call this non-interactive mode; `-p` is short for `--print`. By the end of this you will have asked a one-shot question, piped a file in, read the answer as JSON and decided which tools Claude may use on its own. I ran six one-shot commands for this page, on Windows 11 with Claude Code 2.1.287, in a test folder holding three small files, `notes.txt` (three to-do items), `list.js` (a script that numbers them) and a `README.md`, plus the four-line `CLAUDE.md` from the CLAUDE.md tutorial. I ran four of them in Git Bash and two in PowerShell; the commands are the same in both.

## Before you start: use a folder you trust

A `-p` run skips the workspace trust dialog that an interactive session can show, and the `-p` entry in `claude --help` says: "Only use this in directories you trust." The docs add that, unless you pass `--bare`, a `-p` run runs the hooks in the project's `.claude/settings.json` and connects the MCP servers in its `.mcp.json` (both are ways a project can run code or connect tools) without asking. Practise in a folder you made yourself.

## 1. Ask one question

In your test folder, run:

```powershell
claude -p "Summarise README.md in one sentence" --max-turns 2
```

Mine printed one line and returned to the prompt:

```text
The README describes tiny-notes as a small command-line script, run with `node list.js`, that prints each note in `notes.txt` on its own numbered line.
```

`--max-turns` caps how many agentic turns (rounds of Claude using a tool and reading the result) the run may take; by default there is no limit. It works in print mode only. On 2.1.287 the flag is missing from `claude --help`, but the CLI reference lists it and the run accepted it.

The docs say the command exits with code 0 on success and a non-zero code when the run fails, so a script can check the result.

## 2. Pipe a file in

Print mode reads whatever you pipe into it. I ran this one in PowerShell, exactly as written:

```powershell
cat notes.txt | claude -p "Which of these to-do items needs a phone call? Answer with the item text only." --max-turns 1
```

It printed `call the dentist`. The same pattern works for a build log or a diff, and you can send the answer to a file with `>`; the docs' example is `cat build-error.txt | claude -p 'concisely explain the root cause of this build error' > output.txt`. Piped input is capped at 10MB. For anything larger, save it to a file and name the file in your prompt.

## 3. Get JSON back

`--output-format` takes `text` (the default), `json` or `stream-json` (one JSON object per line as the run happens). I asked Claude to list its project rules as JSON:

```powershell
claude -p "Without opening any files, list the project rules you were given for this folder, in at most four short bullets." --max-turns 1 --output-format json
```

The reply was one JSON object. These are some of its fields, with the values my run returned:

```json
{
  "type": "result",
  "subtype": "success",
  "is_error": false,
  "num_turns": 1,
  "duration_ms": 3178
}
```

The answer text is in `result`, the conversation's ID is in `session_id`, and `total_cost_usd` holds a cost figure that the docs call a client-side estimate, which can differ from your bill. `permission_denials` lists any tool call that was refused; step 4 shows one.

The docs read these fields with jq, a separate command-line JSON tool, for example `claude -p "Summarize this project" --output-format json | jq -r '.result'`. I read them with a short Node.js script instead and did not run jq.

## 4. Choose which tools Claude may use

Claude Code does its work through tools: Read to open a file, Edit to change one, Bash or PowerShell to run a command. In a normal session it asks you before an action that needs approval. In a `-p` run nobody is there to answer. The docs say that from Claude Code v2.1.302, a `-p` run with no permission mode set starts in Manual mode, where a call that needs approval is denied unless something approves it, such as an `--allowedTools` entry or a hook. Before v2.1.302, such a run could start in auto mode if it didn't fetch feature flags, for example on a third-party provider or with `DISABLE_TELEMETRY` set. My runs on 2.1.287 were denied the Manual way.

1. **Ask for an edit without allowing one.** I ran this with `--output-format json`:

   ```powershell
   claude -p "Add the line 'water the plants' to the end of notes.txt." --max-turns 3 --output-format json
   ```

   `notes.txt` stayed the same. The `result` began `I couldn't add the line because permission to write to notes.txt wasn't granted`, and `permission_denials` listed one call to the `Edit` tool.

2. **Allow the tools the job needs.** `--allowedTools` lists tools that run without asking:

   ```powershell
   claude -p "In list.js, print 'No notes yet.' when notes.txt has no notes. Keep the change small." --allowedTools "Read,Edit" --max-turns 5
   ```

   This time it added one line to `list.js` and a sentence to `README.md`. It also tried to run `node list.js` to test the change. That needed an approval the command did not give, and its reply said the script had not been run.

The CLI reference has more ways to set the limits. I did not run these four:

| Flag | What it does |
| --- | --- |
| `--allowedTools "Bash(git diff *)"` | Allows one command pattern instead of a whole tool. The space before `*` matters: `Bash(git diff*)` would also match `git diff-index` |
| `--disallowedTools "Edit"` | Removes a tool. A narrower rule such as `"Bash(rm *)"` keeps the tool and blocks only matching calls |
| `--tools "Read"` | Limits Claude to the built-in tools you name; `""` turns them all off |
| `--permission-mode acceptEdits` | Lets Claude write files and run common file commands such as `mkdir` and `mv` without asking; other commands still need an allow rule |

> [!WARNING]
> You may see `--dangerously-skip-permissions` in other guides. It turns off permission prompts and safety checks altogether (the CLI reference says it is the same as `--permission-mode bypassPermissions`). Anthropic's docs say to use it only in an isolated container or virtual machine without internet access, where Claude Code cannot damage your computer, and that it gives no protection against prompt injection. Do not use it on your own machine. I did not use it for this page; allow the tools a job needs instead.

## For scripts: bare mode

The docs recommend `--bare` for scripted runs. It skips loading your hooks, skills, MCP servers, auto memory and CLAUDE.md files, so the run starts faster. Bare mode does not use your subscription login: for the Anthropic API it reads `ANTHROPIC_API_KEY`, a key created in the Claude Console. I did not run it, since my checks used a subscription login.

## If something goes wrong

- **A reply that says permission wasn't granted.** The tool it needed was not allowed. Check `permission_denials` in the JSON to see which, then add it to `--allowedTools`, as narrowly as the job allows.
- **A run that stops before the job is done.** A low `--max-turns` can end it early; raise the number.
- **Your piped input is too big.** Above 10MB, the docs say Claude Code exits with an error and a non-zero status. Write the content to a file and name it in the prompt.
- **A typo in a flag.** Claude Code reports a bad flag on stderr before the run starts. A failure inside the run, such as a missing login, is printed as the result on stdout, so check the exit code as well as stderr.
- **Unexpected hooks or tools in the run.** The project folder's own settings loaded. Use `--bare`, or run in a folder you trust.

## What next

- Run follow-ups: `claude -p "Now focus on the database queries" --continue` continues the latest conversation, and `--resume` with a `session_id` from the JSON picks a specific one (from the docs; not run here).
- Ask for a fixed shape with `--output-format json` and `--json-schema`; the answer then arrives in a `structured_output` field. If the run ends without a valid answer, the field is missing, so check for it (from the docs; not run here).
- [Give Claude Code your project's rules with CLAUDE.md](/learn/claude-md-project-rules/): a `-p` run reads the same CLAUDE.md files as a session, unless you pass `--bare`.
- [Install Claude Code on Windows and make a first change](/learn/install-claude-code-windows/) if you have not set it up yet.
