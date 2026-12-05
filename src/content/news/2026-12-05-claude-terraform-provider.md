---
title: "Anthropic's new Terraform provider manages *Claude agents as code*"
seoTitle: "Anthropic's Terraform provider for Claude"
date: 2026-12-05
summary: "Anthropic's Terraform provider, in beta since Dec 3, manages Claude Platform workspaces, service accounts and Managed Agents resources from config files."
sourceUrl: https://platform.claude.com/docs/en/release-notes/overview
sourceName: Anthropic
topic: tools
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-terraform-provider.webp
coverAlt: "Screenshot of the Terraform provider page in Claude Platform Docs, with Get started selected in the left navigation, the line Install the Anthropic Terraform provider, sign in, and apply a first configuration, a beta note, a Requirements list naming Terraform 1.11 or later, the ant CLI and access to Claude Managed Agents, and the start of a code block that sets the provider source to anthropics/anthropic"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 3, 2026, Anthropic launched a Terraform provider in beta, so teams can manage Claude Platform resources as code ([Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)). Terraform is a tool that creates and changes cloud resources from configuration files, and "as code" means those files are reviewed and versioned like software. Anthropic's docs say changes go through "the same review, plan, and apply workflow" as a team's other infrastructure ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)).

> [!TIMELINE]
> - **Nov 12** Self-hosted Claude Managed Agents launches
> - **Dec 1** Claude Managed Agents launches in beta on Amazon Bedrock
> - **Dec 3** The Terraform provider launches in beta
>
> Source: [Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)

## What it manages

The provider handles organization resources, such as workspaces, service accounts, Workload Identity Federation issuers and federation rules. It also handles Claude Managed Agents resources, such as agents, environments, vaults and skills ([Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)).

Coverage depends on where Claude runs. On Claude Models on Google Cloud (Anthropic managed) and Claude Platform on AWS, it manages many of these resources. On [Claude Managed Agents on Amazon Bedrock](/news/2026-12-02-claude-managed-agents-amazon-bedrock/), it manages agents, memory stores and memories ([Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)).

## Getting started

The docs list three requirements: Terraform 1.11 or later, the `ant` CLI, and, for Managed Agents resources, an organization with access to Claude Managed Agents ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)). The provider installs from the Terraform Registry under the source address `anthropics/anthropic`:

```hcl
terraform {
  required_providers {
    anthropic = {
      source = "anthropics/anthropic"
    }
  }
}

provider "anthropic" {
  organization_id = var.organization_id
}
```

That is the only official address. The docs warn that a provider runs with access to your Anthropic credentials, and one installed from any other address could read them. The `organization_id` pins the configuration to one organization, and every plan checks that the credentials belong to it ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)).

The docs' example creates an environment and an agent on `claude-opus-5-5`. Every change to an agent publishes a new server-side version. Users sign in with `ant auth login`, and an `ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN` variable in the shell overrides that login. After an apply, a second `terraform plan` should report `No changes`, and Anthropic asks for a bug report if it doesn't ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)).

Deletion protection is on by default, so `terraform destroy` stops with an error until it is turned off. With it off, destroy deletes the environment and archives the agent ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)).

## What isn't known

Resource types and their arguments can change during the beta, and the docs advise committing the lock file to choose when to adopt those changes ([Claude docs](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)). Neither page gives a date for the end of the beta.

## Sources

- [Release notes, December 3, 2026 (Claude docs)](https://platform.claude.com/docs/en/release-notes/overview)
- [Terraform provider (Claude docs)](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/terraform)
