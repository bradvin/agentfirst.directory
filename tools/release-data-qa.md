---
slug: "release-data-qa"
name: "Release and Data QA"
description: "Run structured release and data checks through MCP or an x402 HTTP client."
category: "agent-testing-qa"
tags:
  - "mcp"
  - "x402"
  - "release-testing"
  - "continuous-integration"
  - "reconciliation"
websiteUrl: "https://release-data-qa.defcronyke.workers.dev/"
pricing: "paid"
classification: "agent-enabling"
entityType: "web-api"
developerName: "Jeremy Carter"
docsUrl: "https://github.com/defcron/release-data-qa-mcp#readme"
interfaces:
  - "HTTP API"
  - "MCP server"
  - "agent skill"
deploymentModes:
  - "hosted"
classificationRationaleMd: "The hosted tools give QA agents a worked request, a result schema and a verifiable per-operation quote before execution. The resulting structured evidence can feed a release decision or a human review."
bestForMd: "Agents evaluating release data they already have, including a CI export, image index, finalized receipt, published notice, or score export."
limitationsMd: "A custom comparison requires an x402-capable client and USDC on Base. Tools use supplied inputs. They do not build images, operate TestRail, or fetch arbitrary registry artifacts."
evidenceSources:
  - title: "Release and Data QA developer guide"
    url: "https://github.com/defcron/release-data-qa-mcp#readme"
    claim: "Documents five fixed-price comparisons, structured examples, and unsigned quote and payment workflows over MCP and direct HTTP."
    accessedAt: "2026-11-30"
    sourceType: "official-documentation"
  - title: "Release and Data QA agent skill"
    url: "https://release-data-qa.defcronyke.workers.dev/skill.md"
    claim: "Specifies how an agent selects a tool, prepares input, checks the x402 quote, and records a result and settlement proof."
    accessedAt: "2026-11-30"
    sourceType: "official-documentation"
  - title: "Container image release action"
    url: "https://github.com/defcron/release-data-qa-mcp/tree/main/actions/container-release-check"
    claim: "Uses the comparison report to decide whether required image platforms are present before promotion."
    accessedAt: "2026-11-30"
    sourceType: "official-repository"
---

Release and Data QA compares JUnit and TestRail results, container image indexes, Base USDC payout receipts, tender notices, and MusicXML exports. Its Streamable HTTP server provides synthetic examples with result schemas. Custom comparisons cost 0.02–0.05 USDC on Base.

## So agents can...

- Inspect a worked request and its result schema before sending release data.
- Preview the amount, resource, network and token in an unsigned x402 quote.
- Run an approved comparison and retain the structured findings alongside the release inputs and settlement receipt.
