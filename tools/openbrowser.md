---
slug: "openbrowser"
name: "Open Browser"
description: "Open-source autonomous browser framework for agent web tasks"
category: "web-browser-interaction-tools"
tags:
  - "browser"
  - "automation"
  - "playwright"
websiteUrl: "https://github.com/ntegrals/openbrowser"
githubUrl: "https://github.com/ntegrals/openbrowser"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https%3A%2F%2Fgithub.com%2Fntegrals%2Fopenbrowser"
ogImageUrl: "https://opengraph.githubassets.com/16a4683e8a8a1b1b11569d00797418535e5517f10efd77ed953a12fc51717198/ntegrals/openbrowser"
pricing: "open-source"
classification: "agent-native"
entityType: "software-source-code"
developerName: "ntegrals"
docsUrl: "https://github.com/ntegrals/openbrowser/blob/master/README.md"
licenseUrl: "https://github.com/ntegrals/openbrowser/blob/master/LICENSE"
interfaces:
  - "TypeScript library"
  - "command-line interface"
  - "interactive REPL"
deploymentModes:
  - "application-embedded"
  - "local"
  - "local sandbox package (in-process monitoring)"
evidenceSources:
  - title: "Open Browser repository — framework, providers, and browser controls"
    url: "https://github.com/ntegrals/openbrowser"
    claim: "The maintained repository documents a TypeScript autonomous-browser framework built on Playwright, with natural-language runs, an interactive REPL, persistent sessions, and OpenAI, Anthropic, and Google model support through the Vercel AI SDK."
    accessedAt: "2026-09-03"
    sourceType: "official-repository"
  - title: "Open Browser README — resource monitoring and navigation settings"
    url: "https://github.com/ntegrals/openbrowser/blob/067fc45d649baa961750da8e2f4a75d87c5c75c8/README.md"
    claim: "The repository README describes CPU/memory monitoring, a memory setting, an execution timeout and allowed-domain configuration; navigation allow/block lists are empty by default."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Open Browser sandbox source — in-process resource monitoring"
    url: "https://github.com/ntegrals/openbrowser/blob/067fc45d649baa961750da8e2f4a75d87c5c75c8/packages/sandbox/src/sandbox.ts"
    claim: "The repository sandbox package runs its agent and resource monitor in-process, records process CPU usage and memory, compares sampled process RSS against a memory threshold, and handles execution timeouts; it is not an OS/container security boundary."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "Open Browser sandbox options — configuration rather than CPU quotas"
    url: "https://github.com/ntegrals/openbrowser/blob/067fc45d649baa961750da8e2f4a75d87c5c75c8/packages/sandbox/src/types.ts"
    claim: "Repository SandboxOptions includes timeout, maxMemoryMB, domain allow/block lists and a resource-check interval, but no CPU quota; CPU time is reported as a metric."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "Open Browser URL policy source — navigation filtering"
    url: "https://github.com/ntegrals/openbrowser/blob/067fc45d649baa961750da8e2f4a75d87c5c75c8/packages/core/src/viewport/guards/url-policy.ts"
    claim: "The repository URL policy guard applies allow/block checks to navigation requests, not all network traffic, so these filters are not complete network isolation."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "Open Browser repository license — MIT"
    url: "https://github.com/ntegrals/openbrowser/blob/master/LICENSE"
    claim: "The maintained Open Browser repository is published under the MIT License."
    accessedAt: "2026-09-03"
    sourceType: "official-license"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "Open Browser supplies an autonomous browser loop that interprets tasks, observes pages, and chooses browser actions, so it is agent-native rather than only a passive automation library."
bestForMd: "TypeScript projects that need an agent to complete multi-step browser tasks with Playwright, either as an embedded library, command-line run, or interactive debugging session."
limitationsMd: "A model-provider API key and local browser runtime are required. Navigation is unrestricted by default unless allow/block lists are configured. CPU monitoring is not an enforced CPU quota, and the local sandbox package is not an OS/container security boundary. Navigation filters are not complete network isolation. Use separate resource, credential, filesystem and network isolation for untrusted tasks."
unknownsMd: "The repository describes the framework as production-ready, but the reviewed first-party material does not provide independent reliability, security, or task-success benchmarks."
sortOrder: 30
---

Open Browser is an open-source TypeScript framework for autonomous web browsing. The current project centers on letting agents click, type, navigate, and extract data on live websites, with built-in support for OpenAI, Anthropic, and Google models. The repository's optional local sandbox package provides in-process resource monitoring, a process-memory threshold, timeouts and navigation filters, not OS/container isolation.

## Features

- Playwright-based browser control for clicking, typing, navigation, extraction, and screenshots
- Natural-language agent runs that translate tasks into multi-step browser actions
- Interactive REPL for debugging and exploring live browser sessions
- Multi-model support through OpenAI, Anthropic, and Google providers
- Optional local sandbox package with CPU/memory monitoring, a process-memory threshold, timeouts and navigation allow/block lists

## So agents can...

- Complete web tasks on dynamic sites without writing a full browser script for each flow
- Drop into an interactive browser session to inspect or recover a failing task
- Monitor local browser-agent runs and configure a process-memory threshold, timeouts and navigation filters
