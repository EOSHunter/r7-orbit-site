---
title: "Anthropic lets people *sign in with Claude* to plugins and apps"
seoTitle: "Anthropic adds sign in with Claude, in beta"
date: 2026-12-17
summary: "A beta lets developers add Claude as a sign-in option for plugins, apps and websites. They get the name and email a user approves, and no Claude usage."
sourceUrl: https://claude.com/resources/articles/connect-plugins-with-claude-account
sourceName: Anthropic
topic: tools
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-sign-in-with-claude.webp
coverAlt: "Anthropic's image for the announcement: a hand-drawn black outline of a hand holding up a white, many-pointed star badge with a bold black checkmark on it, on a flat peach background"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 16, 2026, Anthropic launched signing in with Claude in beta. People can now sign up or sign in to a supported plugin, app or website with their Claude account ([Anthropic](https://claude.com/resources/articles/connect-plugins-with-claude-account)).

> [!NUMBERS]
> - **22** plugins named at launch (my count of Anthropic's list), with HubSpot and Plaud coming soon
> - **5** plans in the beta: Free, Pro, Max, Ultra and Team
> - **10** test users for a new app before it is published
>
> Source: [Anthropic](https://claude.com/resources/articles/connect-plugins-with-claude-account), [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)

## How it works for developers

A developer creates an app in Claude Console and registers one OAuth app, which both the plugin's connector and the product's own login page use ([Claude Platform Docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)). Each sign-in is an OpenID Connect (OIDC) authorization code flow with PKCE, a standard way to log in through another account, and Anthropic is the OpenID provider ([docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)).

A new app starts in testing with up to 10 test users. To open it to anyone, the developer publishes it and Anthropic reviews it ([release notes](https://platform.claude.com/docs/en/release-notes/overview)). Inside Claude, adding a connector can show a Continue with Claude dialog, but it stays off for a listing until the developer asks Anthropic to turn it on ([docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)).

## What users approve

Claude's approval page shows the app's name and what it asks for: an identifier for the account and, if requested, the email address and name. The app receives a signed ID token with those details, never the person's Claude credentials. Approving doesn't let the app use Claude on the person's behalf or bill them ([docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)). Anthropic says the feature is for account creation and login only and includes no Claude credits or plan usage ([Anthropic](https://claude.com/resources/articles/connect-plugins-with-claude-account)). Letting customers pay for Claude usage in a product is a separate feature, Linked billing ([docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)).

## Limits

The docs say some members of Claude Enterprise organizations can't sign in this way, and tell developers to give every account another way to log in. Enterprise members and people on the Claude mobile apps don't see the connector dialog. Endpoints and behavior can change during the beta ([docs](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)). Anthropic gives no date for the end of the beta.

## Sources

- [Let users sign up and connect to your plugin with their Claude account (Anthropic)](https://claude.com/resources/articles/connect-plugins-with-claude-account)
- [Let people sign in with Claude (Claude Platform Docs)](https://platform.claude.com/docs/en/manage-claude/oauth-apps/sign-in-with-claude)
- [Release notes (Claude Platform Docs)](https://platform.claude.com/docs/en/release-notes/overview)
