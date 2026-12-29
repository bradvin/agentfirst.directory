---
slug: "mem0"
name: "Mem0"
description: "Persistent memory layer for agents, copilots, and coding tools"
agentSummary: "Mem0 adds durable memory to agents, copilots, and coding tools through hosted APIs, SDKs, a CLI, and an Apache-licensed open-source path. It is a fit when products need to remember user preferences, project context, or prior decisions across sessions without building the full memory layer from scratch."
seoTitle: "Mem0 Persistent Memory for Agents and Copilots"
seoDescription: "Use Mem0 to add persistent agent memory through REST APIs, Python and JavaScript SDKs, CLI, hosted MCP, or self-managed deployments."
category: "long-term-memory-state-management"
tags:
  - "memory"
  - "persistence"
  - "context"
websiteUrl: "https://mem0.ai"
githubUrl: "https://github.com/mem0ai/mem0"
pricing: "freemium"
classification: "agent-enabling"
entityType: "service"
developerName: "Mem0"
docsUrl: "https://docs.mem0.ai/"
pricingUrl: "https://mem0.ai/pricing"
licenseUrl: "https://github.com/mem0ai/mem0/blob/main/LICENSE"
interfaces:
  - "REST API"
  - "Python SDK"
  - "JavaScript SDK"
  - "CLI"
deploymentModes:
  - "hosted"
  - "self-hosted"
  - "in-process library"
evidenceSources:
  - title: "Mem0 Platform overview"
    url: "https://docs.mem0.ai/platform/overview"
    claim: "Mem0 documents managed persistent memory, vector retrieval and reranking, audit logs and workspace governance; governance plan entitlements need confirmation against pricing."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 Platform versus open source"
    url: "https://docs.mem0.ai/platform/platform-vs-oss"
    claim: "Mem0 compares managed and self-managed deployments with REST, Python and JavaScript interfaces, per-memory updates and history, and separate hosted workspace management."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 source repository"
    url: "https://github.com/mem0ai/mem0"
    claim: "The maintained repository provides an embeddable library, a self-hosted server, a cloud-platform path, and a CLI for adding and searching memories."
    accessedAt: "2026-12-28"
    sourceType: "official-repository"
  - title: "Mem0 pricing"
    url: "https://mem0.ai/pricing"
    claim: "Mem0 publishes Free and Custom managed-platform plans, introductory model-funded and ongoing own-LLM-key allowances, and usage-based overages with a user-set monthly cap."
    accessedAt: "2026-12-28"
    sourceType: "official-pricing"
  - title: "Mem0 license"
    url: "https://github.com/mem0ai/mem0/blob/main/LICENSE"
    claim: "The Mem0 open-source repository is licensed under Apache-2.0."
    accessedAt: "2026-09-03"
    sourceType: "official-license"
  - title: "OpenMemory coding-agent memory"
    url: "https://mem0.ai/openmemory"
    claim: "OpenMemory markets coding-agent memory capture, project-scoped recall, memory typing, tagging, editing and access logs; automatic behavior must be checked against the selected integration."
    accessedAt: "2026-12-28"
    sourceType: "official-product-page"
  - title: "Mem0 hosted MCP"
    url: "https://docs.mem0.ai/platform/mem0-mcp"
    claim: "Mem0's authenticated hosted MCP server exposes memory tools that agents invoke to save, search, update and manage memories stored in their Mem0 account."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 Claude Code integration"
    url: "https://docs.mem0.ai/integrations/claude-code"
    claim: "The Claude Code plugin uses lifecycle hooks and background extraction; automatic recall injects up to five memories on the first prompt when it has at least 20 characters."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 open-source overview"
    url: "https://docs.mem0.ai/open-source/overview"
    claim: "Mem0 OSS can run as an application library or self-hosted server with operator-configured models and storage; the server documents its own dashboard and request audit log."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 advanced retrieval"
    url: "https://docs.mem0.ai/platform/features/advanced-retrieval"
    claim: "Advanced retrieval documents reranking that reorders memory results using semantic understanding."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
  - title: "Mem0 Platform graph memory"
    url: "https://docs.mem0.ai/platform/features/graph-memory"
    claim: "Platform docs describe graph-based retrieval on all plans and a separately gated graph view, conflicting with the current pricing page's placement of graph memory under Custom."
    accessedAt: "2026-12-28"
    sourceType: "official-documentation"
classificationRationaleMd: "Mem0 is a memory layer that agents and applications integrate for persistence and retrieval; it augments an agent's context rather than serving as the primary autonomous agent."
bestForMd: "Agents and AI applications that need reusable user preferences, project context, or other memories across conversations and sessions."
limitationsMd: "The self-managed option makes the operator responsible for vector-database, model-provider, and hosting costs and for configuring and maintaining that infrastructure. Automatic capture and context injection depend on the coding-agent integration, not every API or MCP connection. Hosted workspace governance and OSS library/server management differ; confirm graph and governance entitlements for the intended plan."
unknownsMd: "First-party plan descriptions conflict: graph documentation says graph retrieval is available on all plans, while pricing places graph memory under Custom; the Platform overview says audit logs and workspace governance ship by default, while pricing lists audit logs under Custom. Exact graph and governance plan entitlements remain unresolved."
verificationLevel: "documentation-reviewed"
reviewedBy: "foo-bender"
reviewedAt: "2026-09-25"
logoUrl: "https://www.google.com/s2/favicons?sz=64&domain_url=https%3A%2F%2Fmem0.ai"
ogImageUrl: "https://framerusercontent.com/images/Mm4DtRfHMURyBy4FmfV4AFt7OQ.png"
sortOrder: 10
---

Mem0 is a persistent memory layer for AI applications and coding agents. Its product surface spans managed memory APIs, hosted MCP tools and OpenMemory coding-agent integrations, alongside a separate open-source library and self-hosted server. The hosted MCP server stores memories in a Mem0 account and lets agents decide when to save or retrieve them; automatic capture and context injection depend on the chosen integration.

## Features

- Authenticated hosted MCP memory tools for coding agents and MCP-compatible clients
- Automatic capture and background extraction through supported plugins, including Claude Code lifecycle hooks
- Project-scoped recall through coding-agent integrations; Claude Code automatically injects up to five memories on a session's first prompt when it has at least 20 characters, with explicit search for shorter prompts or later questions
- Memory editing and per-memory history; OpenMemory also markets memory typing, tagging and access logs, with management features varying by deployment and plan
- Semantic reranking and documented Platform graph memory, subject to the unresolved plan-entitlement differences noted above

## So agents can...

- Remember user preferences, repo conventions, and prior decisions across sessions
- Pull relevant semantic or episodic context before answering repeated or long-running tasks
- Reduce repetitive prompting by reusing stored implementation notes, troubleshooting history, and project summaries
