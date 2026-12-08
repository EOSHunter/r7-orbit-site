---
title: A tutorial written as *sections*
date: 2026-10-05
summary: Fixture for the tests, not part of the site. A Learning Hub tutorial whose body is a list of blocks instead of Markdown.
format: tutorial
topics:
  - coding-with-ai
  - agents
tools:
  - claude-code
checked: 2026-10-05
checkedWith: Fixture tool, fixture version
level: beginner
time: 15 min
needs:
  - A fixture account
  - A terminal
sources:
  - title: Fixture documentation
    url: https://example.com/fixture-docs/
tags:
  - fixture-sections
author: r7
sections:
  - type: lead
    text: This is a **fixture** tutorial. Its body is a list of blocks, and the facts, the "What you need" box and the sources come from the front matter.
  - type: heading
    text: First, the *setup*
    level: 2
  - type: text
    text: |-
      The word auroraquill appears only here, so the search test can look for it and know the text of a section was indexed.

      1. A first step in the fixture.
      2. A second step in the fixture.
  - type: code
    lang: bash
    title: A command in the fixture
    code: |-
      npm run build
  - type: heading
    text: Then, the *steps*
    level: 2
  - type: callout
    kind: tip
    title: A tip in the fixture
    text: A callout inside a tutorial, as an entry would use one.
  - type: heading
    text: What you *have now*
    level: 2
  - type: text
    text: A closing paragraph of the fixture, under a third heading, so the contents list is drawn.
---
