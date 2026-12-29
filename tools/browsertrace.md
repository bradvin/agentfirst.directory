---
slug: "browsertrace"
name: "BrowserTrace"
description: "Local failure timeline debugger for AI browser-agent runs"
category: "agent-testing-qa"
tags:
  - "browser"
  - "debugging"
  - "observability"
websiteUrl: "https://aaronlab.github.io/browsertrace/"
githubUrl: "https://github.com/aaronlab/browsertrace"
logoUrl: "https://avatars.githubusercontent.com/u/78432083?v=4"
ogImageUrl: "https://aaronlab.github.io/browsertrace/social-preview.png"
pricing: "open-source"
classification: "agent-enabling"
entityType: "software-application"
developerName: "aaronlab"
docsUrl: "https://aaronlab.github.io/browsertrace/"
licenseUrl: "https://github.com/aaronlab/browsertrace/blob/main/LICENSE"
interfaces:
  - "Python SDK"
  - "command-line interface"
  - "local web application"
  - "JSON API"
  - "standalone HTML export"
deploymentModes:
  - "local"
evidenceSources:
  - title: "BrowserTrace repository — capture model, commands, and local storage"
    url: "https://github.com/aaronlab/browsertrace"
    claim: "The repository documents a Python 3.11+ local debugger with a CLI, optional web UI, SQLite and filesystem storage, JSON access, run comparison, and standalone HTML exports with named-field omission options."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "BrowserTrace integrations — primary and secondary adapter scope"
    url: "https://aaronlab.github.io/browsertrace/integrations.html"
    claim: "Browser Use is the primary integration; Stagehand and Skyvern use secondary wrappers, while Playwright plus LLM and custom computer-use flows use supplied snapshots. Captured fields depend on the adapter and supplied or exposed data."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "BrowserTrace v0.1.20 package metadata — alpha and optional UI"
    url: "https://github.com/aaronlab/browsertrace/blob/v0.1.20/pyproject.toml"
    claim: "The current 0.1.20 package declares Alpha development status, requires Python 3.11+, and places local web UI dependencies in the ui extra."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "BrowserTrace v0.1.20 HTML exporter — named-field omission"
    url: "https://github.com/aaronlab/browsertrace/blob/v0.1.20/browsertrace/cli.py"
    claim: "The --public HTML export omits model-I/O, screenshot and URL fields but retains run names, actions and errors, which require inspection for sensitive content before sharing."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "BrowserTrace security policy — inspect exports before sharing"
    url: "https://github.com/aaronlab/browsertrace/blob/05f0215dbe21c00baa6a73a93540c95fe5c2398e/SECURITY.md"
    claim: "The maintainer warns that trace exports remain potentially sensitive, describes the fields omitted by --public, and asks users to review exports before sharing them publicly."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "BrowserTrace license — MIT"
    url: "https://github.com/aaronlab/browsertrace/blob/main/LICENSE"
    claim: "BrowserTrace is published under the MIT License."
    accessedAt: "2026-09-03"
    sourceType: "official-license"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "BrowserTrace records and presents evidence from another browser agent's execution so developers or agents can diagnose failures; it is observability and debugging support rather than an autonomous task agent."
bestForMd: "Developers debugging failed Browser Use runs who need available browser state, actions, model input/output, status, and errors in one local timeline, with secondary support for other browser-agent workflows and capture depth dependent on the integration."
limitationsMd: "Version 0.1.20 is alpha. Python 3.11+ is required, and the local web UI requires the ui extra. Browser Use is the primary integration and the others are secondary; captured fields depend on the adapter and supplied or exposed data. The --public HTML export omits model-I/O, screenshot and URL fields, not all sensitive content; inspect run names, actions and errors before sharing. BrowserTrace does not upload trace files for the user."
unknownsMd: "The repository describes hosted team features as coming soon, so they are not treated as current capabilities. No independent integration-coverage or performance benchmark was found in the reviewed sources."
sortOrder: 45
---

BrowserTrace is an open-source local debugger for AI browser-agent failures. It records runs as step timelines with available screenshot, URL, action, model input/output, status, and error context; captured fields depend on the adapter and supplied or exposed data. Its standalone HTML export with `--public` omits model-I/O, screenshot and URL fields; inspect run names, actions and errors for sensitive content before sharing. Browser Use is the primary integration, with secondary support for Stagehand, Skyvern, Playwright + LLM scripts, and custom computer-use agents.

## Features

- Local step timeline for AI browser-agent runs, with screenshots, URLs, actions, model I/O, status, and errors as supplied or exposed by the integration
- `browsertrace doctor`, `browsertrace demo`, `browsertrace list`, `browsertrace show`, and self-contained HTML export commands
- HTML export with `--public` that omits model-I/O, screenshot and URL fields; inspect run names, actions and errors for sensitive content before attaching a trace to an issue or PR
- Browser Use, Stagehand, Skyvern, Playwright + LLM, and custom computer-use agent examples or wrappers
- Local-first SQLite trace store with no hosted account required

## Allows you to create agents that...

- Produce inspectable failure artifacts when a browser task breaks
- Debug captured model decisions alongside available browser-state evidence
- Export an HTML trace that omits model-I/O, screenshot and URL fields with `--public`; inspect run names, actions and errors for sensitive content before sharing
