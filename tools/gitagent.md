---
slug: "gitagent"
name: "OpenGAP (Git Agent Protocol)"
description: "Git-native open standard for portable AI agent definitions"
category: "agent-frameworks-standards"
tags:
  - "git-native"
  - "open-standard"
  - "agent-definition"
websiteUrl: "https://www.gitagent.sh/opengap"
githubUrl: "https://github.com/open-gitagent/opengap"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https%3A%2F%2Fwww.gitagent.sh%2F"
ogImageUrl: "https://gitagent.sh/og-banner-2.png"
pricing: "open-source"
classification: "agent-internet-protocol"
entityType: "technical-standard"
developerName: "Lyzr Research Labs"
docsUrl: "https://github.com/open-gitagent/opengap/blob/main/spec/SPECIFICATION.md"
licenseUrl: "https://github.com/open-gitagent/opengap/blob/main/LICENSE"
interfaces:
  - "Git repository format"
  - "Reference opengap CLI"
deploymentModes:
  - "local"
evidenceSources:
  - title: "OpenGAP standard page"
    url: "https://www.gitagent.sh/opengap"
    claim: "The standard page identifies OpenGAP as the GitAgent Protocol, an open standard for Git-native agent definitions created at Lyzr Research Labs."
    accessedAt: "2026-12-28"
    sourceType: "official-product-page"
  - title: "GitAgent harness homepage"
    url: "https://www.gitagent.sh/"
    claim: "The root homepage presents GitAgent as a Git-native agent harness and links to the separate OpenGAP standard."
    accessedAt: "2026-12-28"
    sourceType: "official-product-page"
  - title: "OpenGAP repository"
    url: "https://github.com/open-gitagent/opengap"
    claim: "The README identifies OpenGAP as the Git Agent Protocol and opengap as its reference CLI for scaffolding, validation, export and adapter-specific running; runtime orchestration, live tool execution and memory I/O stay in the chosen framework."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "OpenGAP specification"
    url: "https://github.com/open-gitagent/opengap/blob/main/spec/SPECIFICATION.md"
    claim: "The specification, headed gitagent Specification v0.1.0, defines the required agent.yaml manifest and SOUL.md identity file plus optional rules, skills, tool schemas, knowledge, memory, hooks and composition conventions."
    accessedAt: "2026-12-28"
    sourceType: "official-specification"
  - title: "OpenGAP manifest schema"
    url: "https://github.com/open-gitagent/opengap/blob/main/spec/schemas/agent-yaml.schema.json"
    claim: "The public JSON Schema defines concrete agent.yaml constraints, requires name, version and description, and gives spec_version a default of 0.1.0."
    accessedAt: "2026-12-28"
    sourceType: "official-specification"
  - title: "OpenGAP license"
    url: "https://github.com/open-gitagent/opengap/blob/main/LICENSE"
    claim: "The maintained standard and reference CLI are licensed under the MIT License."
    accessedAt: "2026-12-28"
    sourceType: "official-license"
  - title: "OpenGAP reference CLI v0.5.0 release"
    url: "https://github.com/open-gitagent/opengap/releases/tag/v0.5.0"
    claim: "The v0.5.0 CLI release documents session continuation specifically for the claude adapter and rejects its session flags on other adapters; CLI release versions are distinct from the specification version."
    accessedAt: "2026-12-28"
    sourceType: "official-release-notes"
classificationRationaleMd: "OpenGAP defines an open, implementable contract for representing AI agents as portable, version-controlled Git files across runtime boundaries. The standard is distinct from its reference opengap CLI and the separate GitAgent harness."
bestForMd: "Builders implementing a shared agent-definition contract, or teams versioning agent identity, rules and capabilities in Git before adapting them to supported runtime formats with reference tooling."
limitationsMd: "Portable definitions do not guarantee equivalent behavior across runtimes. Orchestration, state-machine and graph wiring, iterative loops, live tool execution and memory I/O remain the chosen runtime's responsibility. Reference CLI export and run support is adapter-specific; interoperability and conformance have not been tested for this listing."
verificationLevel: "documentation-reviewed"
sortOrder: 20
---

OpenGAP (the Git Agent Protocol) is a Git-native, framework-agnostic standard for portable AI agent definitions. Its public specification describes an agent.yaml manifest and SOUL.md identity file, with optional rules, skills, tool schemas, knowledge, memory and composition conventions. This listing covers the representation contract, not the separate GitAgent harness presented at the root website.

The reference opengap CLI documents scaffolding and validation of definitions, export to supported target formats, and running through specific adapters. Support varies by adapter and operation; the standard itself is not a runtime and does not guarantee equivalent execution across frameworks.

## Features

- Required agent.yaml manifest and SOUL.md identity file stored in Git
- Public specification and manifest schema for an implementable agent-definition contract
- Optional rules, skills, tool schemas, knowledge, memory and composition conventions
- Reference opengap CLI for scaffolding and validation, with adapter-specific export and run support
- Version control, branching, pull requests and code review applied to agent definitions
- MIT-licensed specification and reference implementation

## So agents can...

- Have their identity, rules and capabilities represented in a shared, version-controlled repository format
- Have definition changes reviewed through the Git and CI workflows teams already use for code
- Have definitions adapted for supported runtime targets through reference tooling, without assuming portable execution or state
