---
title: Install Claude Code on Windows and make a *first change*
seoTitle: Install Claude Code on Windows
date: 2026-12-08
summary: Install Claude Code from PowerShell, check it with two commands, then have it make one small change to a tiny Node.js project.
format: tutorial
topics:
  - coding-with-ai
  - getting-started
tools:
  - claude-code
checked: 2026-12-08
checkedWith: 2.1.287 (Claude Code) on Windows 11
level: beginner
time: 15–20 min
needs:
  - Windows 10 (version 1809 or newer) or Windows 11, 64-bit
  - A Claude Pro, Max, Ultra, Team or Enterprise plan, or a Claude Console account
  - PowerShell, which comes with Windows
  - Node.js, only to run the example script
sources:
  - title: Claude Code docs, Advanced setup
    url: https://code.claude.com/docs/en/setup
  - title: Claude Code docs, Quickstart
    url: https://code.claude.com/docs/en/quickstart
  - title: Claude Code docs, Troubleshoot installation and login
    url: https://code.claude.com/docs/en/troubleshoot-install
  - title: Claude Code docs, CLI reference
    url: https://code.claude.com/docs/en/cli-reference
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

At the end of this you will have Claude Code, Anthropic's coding agent for the terminal, installed on Windows and checked, and you will have watched it change a three-line script while following a note you left for it. I ran steps 2 to 4 on Windows 11 with Claude Code 2.1.287, and step 6 as a one-shot command. Step 5 is interactive, so it comes from Anthropic's Quickstart. Step 1 is the install command from Anthropic's docs; Claude Code was already on the machine I used, so I did not run it again.

## Before you start

Claude Code needs Windows 10 version 1809 or newer (or Windows Server 2019 or newer), at least 4 GB of RAM, a 64-bit x64 or ARM64 processor and an internet connection. It also needs a paid account: the docs list Pro, Max, Ultra, Team, Enterprise or a Claude Console account, and say the free claude.ai plan does not include Claude Code.

Git for Windows is optional. With it, Claude Code runs shell commands through Git Bash; without it, it uses PowerShell. You do not need to run anything as Administrator.

## 1. Install Claude Code

Open PowerShell from the Start menu. You are in PowerShell when the prompt starts with `PS C:\`. Run the installer from the docs:

```powershell
irm https://claude.ai/install.ps1 | iex
```

It shows no progress while it downloads, so give it a moment. If you are in the older Command Prompt (the prompt shows `C:\` without `PS`), use this line instead:

```batch
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

The docs also offer WinGet, Windows' own package manager: `winget install Anthropic.ClaudeCode`. A WinGet install does not update itself; you run `winget upgrade Anthropic.ClaudeCode` from time to time. The PowerShell and CMD installers update in the background.

> [!NOTE]
> This step is the install from the docs; I did not re-run it here. The machine I used already had Claude Code, so steps 2 to 6 start from a working install.

## 2. Check the install

Open a new terminal window, so it picks up the new program, and ask for the version:

```powershell
claude --version
```

On my machine it printed:

```text
2.1.287 (Claude Code)
```

Your number will be newer or older; any version number means the install worked. For a fuller check, run `claude doctor`. It reads your setup without starting a session. Mine printed, in part:

```text
Claude Code doctor

Running: npm-global (2.1.287)
Platform: win32-x64
Search: OK (bundled)
...
No installation issues found.
```

The `Running` line names how Claude Code was installed. On this machine that was npm; after the PowerShell installer, yours may name a different method.

## 3. Make a tiny project

Claude Code works on the folder you start it in, so give it something small. Make a folder called `tiny-notes` and save three files in it with any text editor.

`notes.txt`, one note per line:

```text
buy milk
fix the bike light
call the dentist
```

`list.js`, a script that numbers the notes:

```js
const fs = require('fs');

const lines = fs.readFileSync('notes.txt', 'utf8').split('\n').filter(Boolean);
lines.forEach((line, i) => console.log(`${i + 1}. ${line}`));
```

`README.md`, one sentence on what it does:

```markdown
# tiny-notes

A small command-line script that prints the notes in notes.txt, one per line, with a number in front of each.

Run it with `node list.js`.
```

Run `node list.js` in the folder. You should see `1. buy milk`, `2. fix the bike light` and `3. call the dentist`.

## 4. Leave Claude a note in CLAUDE.md

A `CLAUDE.md` file in the project folder holds the rules you want Claude to follow every time; Claude Code reads it at the start of each session. Save this as `CLAUDE.md` next to the other three files:

```markdown
# tiny-notes

- Run the script with `node list.js`. There is no build step and no test suite.
- Plain Node.js, no npm packages. Do not add dependencies.
- Use 2-space indentation and single quotes in JavaScript.
- Keep README.md up to date when the script's behaviour changes.
```

The last line is there so you can see it work in step 6. The tutorial [Give Claude Code your project's rules with CLAUDE.md](/learn/claude-md-project-rules/) covers the file in full.

## 5. Sign in and start a session

In PowerShell, go to the folder and start Claude Code:

```powershell
cd tiny-notes
claude
```

The first time, Claude Code asks you to log in and finishes the sign-in in your browser. After that, its prompt appears with the version, the model and the folder above it. Type `/help` for the commands, and `/exit` to leave.

> [!WARNING]
> Not run here: steps 5 and 6 as written are interactive, and I checked this page with one-shot commands only. The sign-in and the session prompt are described from the Quickstart in Anthropic's docs.

## 6. Ask for a first change

At the Claude Code prompt, describe the change in plain words. For example:

```text
In list.js, print 'No notes yet.' when notes.txt has no notes. Keep the change small.
```

The docs say Claude Code finds the file and shows you the change. If it asks before making the change, select **Yes** to approve.

I sent the same request as a one-shot command, which runs without a session and lets Claude read and edit files without asking (the third tutorial explains the flags):

```powershell
claude -p "In list.js, print 'No notes yet.' when notes.txt has no notes. Keep the change small." --allowedTools "Read,Edit" --max-turns 5
```

It added one line to `list.js`, before the loop:

```js
if (lines.length === 0) console.log('No notes yet.');
```

It also added a sentence about the new message to `README.md`, and said it did so because the project's instructions asked for it. That was the rule from step 4. It did not run the script: running a command needed an approval this one-shot command did not give, and its reply said so.

Check the change yourself. Empty the notes file with `Clear-Content notes.txt`, run `node list.js`, and you should see `No notes yet.` Put the three notes back afterwards.

## If something goes wrong

- **`'claude' is not recognized`** after the install: the install folder is not on your PATH yet. The PowerShell installer puts `claude.exe` in `%USERPROFILE%\.local\bin`. This should print `True`:

  ```powershell
  Test-Path "$env:USERPROFILE\.local\bin\claude.exe"
  ```

  If it does, add that folder to your user PATH as the docs' "Fix your PATH" section shows, then open a new terminal.
- **`'irm' is not recognized`**: you are in Command Prompt, not PowerShell. Open PowerShell, or use the CMD line from step 1.
- **`The token '&&' is not a valid statement separator`**: the opposite case. You ran the CMD line in PowerShell; use `irm https://claude.ai/install.ps1 | iex`.
- **`running scripts is disabled on this system`** when you run `claude`: this happens with an npm install, because PowerShell blocks npm's `.ps1` launchers. Run `claude.cmd` instead, or use the PowerShell installer.
- **Two versions fight each other:** `where.exe claude` lists every `claude` on your PATH. The docs advise keeping one install and recommend the one in `%USERPROFILE%\.local\bin`.
- **Anything else:** `claude doctor` lists problems it finds with a suggested fix for each, and the troubleshooting page matches error messages to fixes.

## What next

- [Give Claude Code your project's rules with CLAUDE.md](/learn/claude-md-project-rules/): what to write in the file, `/init`, and where the files live.
- [Run Claude Code one-shot with claude -p](/learn/claude-code-headless/): the command from step 6, piping files in, JSON output and limiting tools.
- In your own project, start with a question before a change. The Quickstart suggests `what does this project do?`
