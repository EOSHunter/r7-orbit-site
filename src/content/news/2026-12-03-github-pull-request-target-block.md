---
title: "GitHub now blocks *pull_request_target* in affected public repos"
seoTitle: "GitHub blocks pull_request_target in some repos"
date: 2026-12-03
summary: "Since Dec 2, GitHub Actions blocks pull_request_target workflows by default in affected public repositories unless an event policy allows them."
sourceUrl: https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/
sourceName: GitHub
topic: security
tags: [security]
cover: /media/news/github-pull-request-target-block.webp
coverAlt: "The word Changelog and a red Retired label over the silhouette of GitHub's cat mascot, set against a red circle on a dark background"
coverCredit: GitHub
author: pulsar
draft: false
---

GitHub said that from Dec 2, 2026, GitHub Actions (its automation service) blocks `pull_request_target` workflows by default in affected public repositories, unless an applicable event policy explicitly allows them ([GitHub Changelog](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)).

> [!TIMELINE]
> - **Nov 2** GitHub announces Dec 2 as the enforcement date, replacing Nov 2
> - **Nov 9** First temporary block, 16:00 to 18:00 UTC
> - **Nov 16** Second temporary block, same hours
> - **Dec 2** Enforcement begins
>
> Source: [GitHub, Nov 2](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/), [GitHub, Dec 2](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)

## Who is affected

The change applies to affected public repositories on GitHub Free, GitHub Team and GitHub Enterprise Cloud ([GitHub Changelog](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)). GitHub Enterprise Server is not included ([GitHub, Nov 2](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/)). Private and internal repositories are not affected, and an applicable event policy you already configured still applies ([GitHub Changelog](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)).

## Why GitHub blocks it

`pull_request_target` starts a workflow for a pull request but runs it in the context of the base repository, the one receiving the change, with access to its secrets. If that workflow runs untrusted code from a fork (someone else's copy of the project), it can expose those secrets or compromise the build pipeline ([GitHub Changelog](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)). GitHub's docs call this a "pwn request" and note that `npm install` or `npm run build` can run an attacker's code ([GitHub Docs](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)).

## What to check

If your workflows respond to pull requests from forks, GitHub advises these steps ([GitHub Changelog](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)):

- Look in Policy insights for blocked workflow runs.
- Move affected workflows to a safer event, such as `pull_request`, where appropriate.
- If a workflow needs `pull_request_target`, create or update an event policy that allows it. You can limit the policy to specific workflow files.
- Before allowing it, confirm the workflow will not run untrusted pull request code with access to secrets or a privileged token.

Switching triggers does not cover every case. The docs say `issue_comment` or `workflow_run` workflows that fetch and run a fork's code are vulnerable the same way ([GitHub Docs](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)).

## Sources

- [pull_request_target enforcement begins December 2 (GitHub Changelog)](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)
- [pull_request_target blocked by default December 2 (GitHub Changelog)](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/)
- [Securely using pull_request_target (GitHub Docs)](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)
