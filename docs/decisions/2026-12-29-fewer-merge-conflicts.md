# Fewer merge conflicts

Dec 29, 2026.

Pull requests kept conflicting with main. What the history shows:

- One pull request was open, the one that repairs the tests (PR 162). It changes 143 files. In the four days after it opened main changed 21 times, and 9 of those changes edited files it also edits.
- Most pull requests never conflict: half of the 168 merged ones were open for under 9 minutes, and 9 in 10 for under 45.
- It grew that large because tests had been breaking on main since October. Main requires only the build. 38 of its 79 changes in December were branches moved onto it without a pull request, so the types, lint and tests never ran on them. On Dec 29 main failed a unit test for that reason.
- `docs/DECISIONS.md` was edited by 15 of those 79 changes, more than any other file. New entries went to the same two spots, the top and the end, so two branches that each recorded a decision conflicted.
- In October half of the conflicts (12 of 23) were in `CLAUDE.md`, when several branches described new files on the same lines. It has changed 3 times in December.
- Not a cause: the daily news (it only adds new files), generated fixtures, and Windows line endings (every text file is stored with LF).

So:

- A decision is its own file here, named `YYYY-MM-DD-short-name.md`. `docs/DECISIONS.md` takes no new entries.
- The working rules in `CLAUDE.md` ("How to work") ask for short-lived pull requests, for main to be merged in daily, and for types, lint and unit tests to pass before anything reaches main.
