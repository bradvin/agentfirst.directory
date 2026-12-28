---
slug: "local-ci"
name: "Local CI"
description: "Source-available local GitHub Actions runner designed for AI-agent development loops"
category: "agent-testing-qa"
tags:
  - "local-ci"
  - "agent-ci"
  - "github-actions"
  - "developer-tools"
websiteUrl: "https://local-ci.dev/"
githubUrl: "https://github.com/redwoodjs/local-ci"
logoUrl: "https://avatars.githubusercontent.com/u/45050444?v=4"
pricing: "source-available"
classification: "agent-enabling"
entityType: "software-application"
developerName: "RedwoodJS Inc"
docsUrl: "https://local-ci.dev/"
licenseUrl: "https://github.com/redwoodjs/local-ci/blob/main/LICENSE"
interfaces:
  - "command-line interface"
  - "NDJSON event stream"
  - "agent skill"
deploymentModes:
  - "local Docker"
  - "remote Docker"
  - "local macOS virtual machines"
evidenceSources:
  - title: "Local CI product site — local GitHub Actions runner workflow"
    url: "https://local-ci.dev/"
    claim: "The current product site documents local GitHub Actions execution, local caches, pause-on-failure, and retry-in-place workflows for coding agents."
    accessedAt: "2026-09-03"
    sourceType: "official-product-page"
  - title: "Local CI repository — requirements, interfaces, and Agent CI migration"
    url: "https://github.com/redwoodjs/local-ci"
    claim: "The maintained repository documents the CLI and NDJSON interface, Docker requirement, platform caveats, and the rename from Agent CI to Local CI."
    accessedAt: "2026-09-03"
    sourceType: "official-repository"
  - title: "Local CI license — FSL-1.1-MIT"
    url: "https://github.com/redwoodjs/local-ci/blob/main/LICENSE"
    claim: "RedwoodJS Inc publishes Local CI under FSL-1.1-MIT, which restricts competing use and grants an MIT future license after two years."
    accessedAt: "2026-09-03"
    sourceType: "official-license"
  - title: "Local CI README at dtu-github-actions@0.18.1 — job caches and explicit pause mode"
    url: "https://raw.githubusercontent.com/redwoodjs/local-ci/dtu-github-actions%400.18.1/packages/cli/README.md"
    claim: "Each job has private writable node_modules; npm shares its download cache, while pnpm, Yarn, and Bun can reuse lockfile-keyed dependency snapshots. Warm-cache gains depend on the workflow and cache state; --pause-on-failure enables inspection and targeted retry of a paused failed container."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
verificationLevel: "documentation-reviewed"
classificationRationaleMd: "The software shortens an agent's development feedback loop by executing existing GitHub Actions workflows locally; it enables agents but does not itself plan or carry out general user goals."
bestForMd: "Coding-agent workflows that need repeatable local pre-flight checks, warm dependency-cache reuse, and, with --pause-on-failure, the ability to inspect and retry a failed CI step before pushing."
limitationsMd: "A running Docker provider is required for ordinary jobs. macOS jobs require Apple Silicon plus Tart and sshpass, and Windows jobs are not supported. The canonical product and package are now Local CI; the Agent CI package remains a compatibility alias only during the 0.x line."
unknownsMd: "No workflow-compatibility claim was hands-on tested for this record."
sortOrder: 40
---

Local CI, formerly Agent CI, is a local GitHub Actions runner built for AI-agent development workflows. It focuses on running workflows on your machine with local cache reuse and, when --pause-on-failure is enabled, preserving a failed container so an agent can inspect, fix, and retry without pushing commits to trigger remote CI.

## Features

- Local package-manager and tool caches for faster warm reruns; each job has private writable `node_modules`, with npm download-cache reuse and lockfile-keyed dependency snapshots for pnpm, Yarn, and Bun
- `--pause-on-failure` preserves the failed container for inspection and targeted retry
- Retry support for paused failed steps instead of restarting the whole workflow from scratch
- Emulation layer around the official GitHub Actions runner binary rather than a full custom reimplementation
- Guidance for integrating local CI runs into agent instruction files like `AGENTS.md` or `CLAUDE.md`

## So agents can...

- Run CI checks locally before pushing code and reduce remote-CI waiting during iterative checks; actual timings depend on the workflow and cache warmth
- Inspect and fix failing workflow steps without losing the container state when `--pause-on-failure` is enabled
- Treat GitHub Actions as part of an iterative local agent workflow instead of a remote-only gate
